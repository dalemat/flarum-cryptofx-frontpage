# CryptoFX Frontpage for Flarum

![License](https://img.shields.io/badge/license-MIT-blue.svg)
[![Latest Stable Version](https://img.shields.io/packagist/v/cryptofx/flarum-cryptofx-frontpage.svg)](https://packagist.org/packages/cryptofx/flarum-cryptofx-frontpage)

A classic, dense forum frontpage theme for Flarum that transforms your forum into a traditional layout with maximum content density.

## ✨ Features

- 🎨 **Classic Design**: Cream/beige background with traditional forum styling
- 📊 **Live Statistics**: Real-time member count, topics, and posts display
- 🔍 **Integrated Search**: Quick search box in header
- 🏷️ **Category Links**: Auto-generated from your Flarum tags
- 📱 **Mobile Responsive**: Optimized for all screen sizes
- ⚡ **High Density**: Display 50+ discussions per page
- 🔗 **Traditional Links**: Blue links that turn purple when visited
- 📌 **Minimal Layout**: Maximum content with minimal spacing
- 🚫 **No Avatars**: Clean, text-focused interface

## 📦 Installation

Install via Composer:

```bash
composer require cryptofx/flarum-cryptofx-frontpage
```

Enable the extension:

```bash
php flarum cache:clear
```

Then go to **Admin Panel → Extensions** and enable "CryptoFX Frontpage"

## 🎨 Customization

### Change Colors

Edit `less/forum.less` and modify these variables:

```less
@cryptofx-green: #006400;    // Main theme color
@cryptofx-link: #0000EE;     // Link color
@cryptofx-visited: #551A8B;  // Visited link color
@cryptofx-bg: #FFFEF0;       // Background color
```

### Change Discussions Per Page

Edit `js/src/forum/index.js`:

```javascript
params.page.limit = 50;  // Change to desired number
```

After making changes, rebuild:

```bash
cd vendor/cryptofx/flarum-cryptofx-frontpage
npm install
npm run build
cd ../../..
php flarum cache:clear
```

## 📋 Requirements

- Flarum ^1.0
- PHP ^7.3 | ^8.0
- Node.js ^14.0 (for building assets)
- Composer

## 🐛 Support

- [Report Issues](https://github.com/dalemat/flarum-cryptofx-frontpage/issues)
- [View Source Code](https://github.com/dalemat/flarum-cryptofx-frontpage)

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details

## 👥 Credits

Created by **CryptoFX Team**

## 🔗 Links

- [Flarum](https://flarum.org/)
- [Packagist](https://packagist.org/packages/cryptofx/flarum-cryptofx-frontpage)
