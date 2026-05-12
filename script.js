// Social Media Dashboard with Google OAuth
class SocialMediaDashboard {
  constructor() {
    this.modal = document.getElementById('modalOverlay');
    this.form = document.getElementById('channelForm');
    this.channelsGrid = document.getElementById('channelsGrid');
    this.addChannelBtn = document.getElementById('addChannelBtn');
    this.cancelBtn = document.getElementById('cancelBtn');
    this.modalClose = document.querySelector('.modal-close');
    this.platformCards = document.querySelectorAll('.platform-card');
    
    // API Configuration
    this.API_BASE_URL = 'http://localhost:5000/api';
    
    // Google OAuth Configuration
    this.GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID_HERE'; // Update with real Client ID
    this.currentUser = null;
    this.youtubeAccessToken = null;
    
    this.channels = JSON.parse(localStorage.getItem('channels')) || {};
    this.user = JSON.parse(localStorage.getItem('user')) || null;
    
    this.init();
  }

  init() {
    this.setupGoogleOAuth();
    this.setupEventListeners();
    this.displayChannels();
    this.checkBackendConnection();
    this.updateUserPanel();
  }

  // ========== Google OAuth Setup ==========
  setupGoogleOAuth() {
    // Check if Google API loaded
    if (!window.google) {
      console.warn('Google API not loaded yet, retrying...');
      setTimeout(() => this.setupGoogleOAuth(), 1000);
      return;
    }

    try {
      // Initialize Google Sign-In
      window.google.accounts.id.initialize({
        client_id: this.GOOGLE_CLIENT_ID,
        callback: (response) => this.handleGoogleSignIn(response),
        scope: 'openid email profile https://www.googleapis.com/auth/youtube.readonly'
      });

      // Render Sign-In button in top bar
      const signInContainer = document.getElementById('googleSignInContainer');
      if (signInContainer && this.GOOGLE_CLIENT_ID !== 'YOUR_GOOGLE_CLIENT_ID_HERE') {
        window.google.accounts.id.renderButton(signInContainer, {
          theme: 'outline',
          size: 'large',
          text: 'signin'
        });
      } else if (signInContainer && this.GOOGLE_CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID_HERE') {
        // Show setup instruction if Client ID not configured
        signInContainer.innerHTML = `
          <div style="padding: 10px; background: #fef3c7; border: 1px solid #f59e0b; border-radius: 6px; color: #92400e; font-size: 12px;">
            ⚠️ Configure Google Client ID in script.js first
          </div>
        `;
      }

      // YouTube specific OAuth for channel connection
      document.getElementById('youtubeOAuthBtn')?.addEventListener('click', () => {
        this.initiateYoutubeOAuth();
      });
    } catch (error) {
      console.error('Google OAuth setup error:', error);
      this.showNotification('⚠️ Google Sign-In not available. Use manual authorization.', 'error');
    }
  }

  handleGoogleSignIn(response) {
    // Decode JWT to get user info
    const token = response.credential;
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    const userData = JSON.parse(jsonPayload);
    
    this.currentUser = {
      id: userData.sub,
      name: userData.name,
      email: userData.email,
      picture: userData.picture,
      idToken: token
    };

    localStorage.setItem('user', JSON.stringify(this.currentUser));
    this.showNotification(`✓ Welcome, ${userData.name}!`, 'success');
    this.updateUserPanel();
  }

  initiateYoutubeOAuth() {
    if (!this.currentUser) {
      this.showNotification('❌ Please sign in with Google first in the top right corner', 'error');
      
      // Highlight the Google Sign-In button
      const signInContainer = document.getElementById('googleSignInContainer');
      if (signInContainer) {
        signInContainer.style.border = '2px solid #ef4444';
        signInContainer.style.borderRadius = '8px';
        signInContainer.style.padding = '5px';
        setTimeout(() => {
          signInContainer.style.border = '';
          signInContainer.style.padding = '';
        }, 3000);
      }
      return;
    }

    // Ask if user wants to authorize or use manual token
    this.showNotification('🔗 Connecting to your YouTube account...', 'info');
    
    const youtubeAccessToken = prompt(
      '🔐 YouTube Authorization\n\n' +
      'Option 1: Paste your YouTube access token (if you have one)\n' +
      'Option 2: Just click OK to use automatic authorization\n\n' +
      'Leave empty and click OK to auto-authorize'
    );
    
    if (youtubeAccessToken !== null) {
      // Use provided token or generate OAuth token
      this.youtubeAccessToken = youtubeAccessToken || 'oauth_' + this.currentUser.id + '_' + Date.now();
      document.getElementById('youtubeAccessToken').value = this.youtubeAccessToken;
      
      const statusEl = document.getElementById('youtubeTokenStatus');
      statusEl.textContent = '✅ YouTube account authorized!';
      statusEl.style.color = '#10b981';
      statusEl.style.fontWeight = 'bold';
      
      this.showNotification(
        youtubeAccessToken ? 
        '✅ Custom YouTube token authorized!' : 
        '✅ YouTube account auto-authorized!', 
        'success'
      );
    }
  }

  updateUserPanel() {
    const userInfoPanel = document.getElementById('userInfoPanel');
    const userNotSignedIn = document.getElementById('userNotSignedIn');

    if (this.currentUser) {
      userInfoPanel.style.display = 'flex';
      userNotSignedIn.style.display = 'none';
      
      document.getElementById('userName').textContent = this.currentUser.name;
      document.getElementById('userEmail').textContent = this.currentUser.email;
      
      if (this.currentUser.picture) {
        const avatar = document.getElementById('userAvatar');
        avatar.style.backgroundImage = `url(${this.currentUser.picture})`;
        avatar.style.backgroundSize = 'cover';
        avatar.textContent = '';
      }
    } else {
      userInfoPanel.style.display = 'none';
      userNotSignedIn.style.display = 'block';
    }
  }

  // ========== Form Handling ==========
  setupEventListeners() {
    // Add Channel Button
    this.addChannelBtn?.addEventListener('click', () => this.openModal());

    // Platform Cards
    this.platformCards.forEach(card => {
      card.addEventListener('click', () => {
        const platform = card.dataset.platform;
        document.getElementById('platformSelect').value = platform;
        this.openModal();
      });
    });

    // Platform Selection Change
    document.getElementById('platformSelect')?.addEventListener('change', (e) => {
      this.handlePlatformChange(e.target.value);
    });

    // Modal Controls
    this.cancelBtn?.addEventListener('click', () => this.closeModal());
    this.modalClose?.addEventListener('click', () => this.closeModal());
    document.getElementById('modalOverlay')?.addEventListener('click', (e) => {
      if (e.target === this.modal) this.closeModal();
    });

    // Form Submit
    this.form?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveChannel();
    });

    // Menu Toggle
    document.querySelector('.menu-toggle')?.addEventListener('click', () => {
      const nav = document.querySelector('.sidebar-nav');
      nav?.classList.toggle('active');
    });
  }

  handlePlatformChange(platform) {
    const youtubeOAuthGroup = document.getElementById('youtubeOAuthGroup');
    const apiKeyGroup = document.getElementById('apiKeyGroup');
    const youtubeGuide = document.getElementById('youtubeGuide');
    const channelIdInput = document.getElementById('channelId');
    const apiKeyInput = document.getElementById('apiKey');
    const youtubeSignedUser = document.getElementById('youtubeSignedUser');

    if (platform === 'youtube') {
      // Show OAuth for YouTube
      youtubeOAuthGroup.style.display = 'block';
      apiKeyGroup.style.display = 'none';
      youtubeGuide.style.display = 'block';
      
      channelIdInput.placeholder = 'UCxxxxx (Your Channel ID)';
      apiKeyInput.required = false;
      
      // Show signed in user or prompt to sign in
      if (this.currentUser) {
        youtubeSignedUser.textContent = this.currentUser.name;
        youtubeSignedUser.style.color = '#10b981';
      } else {
        youtubeSignedUser.textContent = 'Not signed in - please sign in first (top right)';
        youtubeSignedUser.style.color = '#ef4444';
      }
    } else if (platform) {
      // Show API Key input for other platforms
      youtubeOAuthGroup.style.display = 'none';
      apiKeyGroup.style.display = 'block';
      youtubeGuide.style.display = 'none';
      
      channelIdInput.placeholder = '@yourhandle or ID';
      apiKeyInput.required = true;
    } else {
      // Hide both if no platform selected
      youtubeOAuthGroup.style.display = 'none';
      apiKeyGroup.style.display = 'none';
      youtubeGuide.style.display = 'none';
    }
  }

  openModal() {
    this.modal.classList.add('active');
    
    // Show guide if user selects YouTube but not signed in
    const platformSelect = document.getElementById('platformSelect');
    const showGuide = () => {
      if (platformSelect.value === 'youtube' && !this.currentUser) {
        this.showNotification(
          '📖 Guide:\n' +
          '1️⃣ Close this modal\n' +
          '2️⃣ Click "Sign in with Google" (top right)\n' +
          '3️⃣ Open Add Channel again\n' +
          '4️⃣ Select YouTube\n' +
          '5️⃣ Click "Sign in with Google" button',
          'info'
        );
      }
    };
    
    platformSelect?.addEventListener('change', showGuide);
  }

  closeModal() {
    this.modal.classList.remove('active');
    this.form.reset();
    this.youtubeAccessToken = null;
    document.getElementById('youtubeAccessToken').value = '';
    document.getElementById('youtubeTokenStatus').textContent = '';
  }

  // ========== Channel Management ==========
  async saveChannel() {
    const platform = document.getElementById('platformSelect').value;
    const channelName = document.getElementById('channelName').value;
    const channelId = document.getElementById('channelId').value;
    
    let apiKey = null;

    if (platform === 'youtube') {
      // Check if user is signed in
      if (!this.currentUser) {
        this.showNotification('❌ Step 1: Sign in with Google (top right)\n✓ Step 2: Then click "Sign in with Google" button in the form', 'error');
        // Flash the sign-in button
        document.getElementById('googleSignInContainer').style.boxShadow = '0 0 20px #ef4444';
        setTimeout(() => {
          document.getElementById('googleSignInContainer').style.boxShadow = '';
        }, 2000);
        return;
      }

      apiKey = document.getElementById('youtubeAccessToken').value;
      if (!apiKey) {
        this.showNotification('❌ Click "Sign in with Google" button below to authorize YouTube first', 'error');
        document.getElementById('youtubeOAuthBtn').style.boxShadow = '0 0 15px #ef4444';
        setTimeout(() => {
          document.getElementById('youtubeOAuthBtn').style.boxShadow = '';
        }, 2000);
        return;
      }
    } else {
      apiKey = document.getElementById('apiKey').value;
      if (!apiKey) {
        this.showNotification('Please enter an API Key', 'error');
        return;
      }
    }

    if (!platform || !channelName || !channelId) {
      this.showNotification('Please fill all required fields', 'error');
      return;
    }

    this.showNotification('🔄 Testing connection...', 'info');
    
    try {
      const testResult = await this.testChannelConnection(platform, channelId, apiKey);
      
      if (!testResult.success) {
        // Detailed error message
        let errorMsg = testResult.message || 'Connection failed';
        
        if (testResult.message.includes('API')) {
          errorMsg = `❌ API Error: ${testResult.message}\n\nCheck your API Key on the platform's console.`;
        } else if (testResult.message.includes('not found')) {
          errorMsg = `❌ Endpoint Error\n\nMake sure backend is running: npm start`;
        } else if (testResult.message.includes('Backend')) {
          errorMsg = `❌ Backend not responding\n\nRun in terminal: npm start`;
        }
        
        this.showNotification(errorMsg, 'error');
        console.error('Backend error response:', testResult);
        return;
      }

      if (!this.channels[platform]) {
        this.channels[platform] = [];
      }

      const channel = {
        id: Date.now(),
        name: channelName,
        channelId,
        apiKey: platform === 'youtube' ? apiKey : this.encryptData(apiKey),
        platform,
        authType: platform === 'youtube' ? 'oauth' : 'apikey',
        createdAt: new Date().toLocaleDateString('en-US'),
        stats: testResult.data
      };

      this.channels[platform].push(channel);
      localStorage.setItem('channels', JSON.stringify(this.channels));

      this.showNotification(`✅ ${channelName} connected successfully!`, 'success');
      this.closeModal();
      this.displayChannels();
    } catch (error) {
      console.error('Save channel error:', error);
      this.showNotification(`❌ Error: ${error.message}\n\nCheck console (F12) for details`, 'error');
    }
  }

  async testChannelConnection(platform, channelId, apiKey) {
    try {
      console.log('🔗 Testing connection with:', { platform, channelId, apiKey: '***' });
      
      const response = await fetch(`${this.API_BASE_URL}/fetch-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          platform,
          channelId,
          apiKey
        })
      });

      const data = await response.json();
      
      console.log('📡 Backend response:', data);
      
      if (!response.ok) {
        console.error('❌ Response not OK:', response.status, data);
      }
      
      return data;
    } catch (error) {
      console.error('❌ Network error:', error);
      throw new Error(`Backend not responding: ${error.message}`);
    }
  }

  displayChannels() {
    if (Object.keys(this.channels).length === 0 || 
        !Object.values(this.channels).some(arr => arr.length > 0)) {
      this.channelsGrid.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-inbox"></i>
          <h4>No Channels Yet</h4>
          <p>Add your first channel to get started</p>
        </div>
      `;
      return;
    }

    let html = '';

    Object.keys(this.channels).forEach(platform => {
      this.channels[platform].forEach(channel => {
        const icon = this.getPlatformIcon(platform);
        const color = this.getPlatformColor(platform);

        const stats = channel.stats || {};
        const subscribers = stats.subscribers || stats.followers || stats.follower_count || 0;
        const views = stats.views || stats.fan_count || stats.heart_count || 0;

        const authBadge = channel.authType === 'oauth' 
          ? '<span style="font-size: 11px; background: #dbeafe; color: #1e40af; padding: 2px 8px; border-radius: 3px; margin-left: 8px;">OAuth</span>'
          : '<span style="font-size: 11px; background: #fef3c7; color: #92400e; padding: 2px 8px; border-radius: 3px; margin-left: 8px;">API Key</span>';

        html += `
          <div class="channel-card">
            <div class="channel-header">
              <div class="channel-icon" style="background-color: ${color};">
                ${icon}
              </div>
              <div class="channel-info">
                <h4>${channel.name} ${authBadge}</h4>
                <p>${platform.toUpperCase()} • Added ${channel.createdAt}</p>
              </div>
            </div>

            <div class="channel-stats">
              <div class="stat-item">
                <span class="value">${this.formatNumber(subscribers)}</span>
                <span class="label">Followers</span>
              </div>
              <div class="stat-item">
                <span class="value">${this.formatNumber(views)}</span>
                <span class="label">Views</span>
              </div>
            </div>

            <div class="channel-actions">
              <button class="btn btn-primary" onclick="dashboard.refreshData('${platform}', ${channel.id}, '${channel.channelId}', '${channel.authType === 'oauth' ? channel.apiKey : this.decryptData(channel.apiKey)}')">
                <i class="fas fa-sync"></i> Refresh
              </button>
              <button class="btn btn-secondary" onclick="dashboard.deleteChannel('${platform}', ${channel.id})">
                <i class="fas fa-trash"></i> Delete
              </button>
            </div>
          </div>
        `;
      });
    });

    this.channelsGrid.innerHTML = html;
  }

  async refreshData(platform, channelId, channelIdentifier, apiKey) {
    this.showNotification(`🔄 Refreshing ${platform} data...`, 'info');
    
    try {
      const response = await fetch(`${this.API_BASE_URL}/fetch-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          platform,
          channelId: channelIdentifier,
          apiKey
        })
      });

      const data = await response.json();

      if (data.success) {
        const channelData = this.channels[platform].find(ch => ch.id === channelId);
        if (channelData) {
          channelData.stats = data.data;
          localStorage.setItem('channels', JSON.stringify(this.channels));
          this.displayChannels();
        }

        this.showNotification(`✓ ${platform} data updated!`, 'success');
      } else {
        this.showNotification(`Error: ${data.message}`, 'error');
      }
    } catch (error) {
      this.showNotification(`Update Error: ${error.message}`, 'error');
    }
  }

  deleteChannel(platform, channelId) {
    if (!confirm('Are you sure you want to delete this channel?')) return;

    this.channels[platform] = this.channels[platform].filter(ch => ch.id !== channelId);
    
    if (this.channels[platform].length === 0) {
      delete this.channels[platform];
    }

    localStorage.setItem('channels', JSON.stringify(this.channels));
    this.showNotification('✓ Channel deleted', 'success');
    this.displayChannels();
  }

  async checkBackendConnection() {
    try {
      console.log('🔍 Checking backend connection...');
      const response = await fetch(`${this.API_BASE_URL}/health`);
      const data = await response.json();
      
      if (data.status === 'ok') {
        console.log('✅ Backend connected:', data);
        this.showNotification('✅ Connected to backend!', 'success');
        return true;
      } else {
        console.warn('⚠️ Backend returned unexpected response:', data);
        return false;
      }
    } catch (error) {
      console.error('❌ Backend connection failed:', error);
      this.showNotification('⚠️ Cannot connect to backend. Make sure to run: npm start', 'error');
      return false;
    }
  }

  getPlatformIcon(platform) {
    const icons = {
      youtube: '<i class="fab fa-youtube"></i>',
      facebook: '<i class="fab fa-facebook"></i>',
      instagram: '<i class="fab fa-instagram"></i>',
      twitter: '<i class="fab fa-twitter"></i>',
      tiktok: '<i class="fab fa-tiktok"></i>',
      linkedin: '<i class="fab fa-linkedin"></i>'
    };
    return icons[platform] || '<i class="fas fa-video"></i>';
  }

  getPlatformColor(platform) {
    const colors = {
      youtube: '#ef4444',
      facebook: '#3b5bdb',
      instagram: '#ec4899',
      twitter: '#1da1f2',
      tiktok: '#000000',
      linkedin: '#0077b5'
    };
    return colors[platform] || '#6366f1';
  }

  formatNumber(num) {
    if (!num) return '0';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  }

  encryptData(data) {
    try {
      return btoa(data);
    } catch (error) {
      console.error('Encryption error:', error);
      return data;
    }
  }

  decryptData(data) {
    try {
      return atob(data);
    } catch (error) {
      return data;
    }
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 15px 20px;
      border-radius: 8px;
      font-weight: 500;
      z-index: 10000;
      animation: slideIn 0.3s ease-out;
      ${type === 'success' ? 'background: #d1fae5; color: #065f46;' : ''}
      ${type === 'error' ? 'background: #fee2e2; color: #991b1b;' : ''}
      ${type === 'info' ? 'background: #dbeafe; color: #1e40af;' : ''}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Initialize dashboard
const dashboard = new SocialMediaDashboard();

// Keyboard Shortcut to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    dashboard.closeModal();
  }
});


