/**
 * CryptoFX Frontpage Extension
 * Version: 1.0.0
 * Author: CryptoFX Team
 */

import app from 'flarum/forum/app';
import { extend } from 'flarum/common/extend';
import IndexPage from 'flarum/forum/components/IndexPage';
import DiscussionList from 'flarum/forum/components/DiscussionList';

app.initializers.add('cryptofx/frontpage', () => {
    
    // Increase discussions per page for dense layout
    extend(DiscussionList.prototype, 'requestParams', function(params) {
        params.page = params.page || {};
        params.page.limit = 50;
    });
    
    // Add custom header elements on page creation
    extend(IndexPage.prototype, 'oncreate', function() {
        this.addStatsBar();
        this.addSearchBox();
        this.addSectionTitle();
        this.addCategoryLinks();
        this.addFooterLinks();
    });
    
    // Stats bar with member count and date/time
    IndexPage.prototype.addStatsBar = function() {
        const stats = app.forum.attribute('stats') || {};
        const memberCount = (stats.userCount || 0).toLocaleString();
        const topicCount = (stats.discussionCount || 0).toLocaleString();
        const postCount = (stats.postCount || 0).toLocaleString();
        
        const now = new Date();
        const dateStr = now.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        const timeStr = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        });
        
        const statsHTML = `
            <div class="ForumStats">
                <div class="stats-welcome">
                    Welcome, <strong>${app.session.user ? app.session.user.username() : 'Guest'}</strong>: 
                    <a href="${app.route('register')}">Register</a> • 
                    <a href="${app.route('login')}">Login</a> • 
                    <a href="${app.route('index')}">New</a>
                </div>
                <div class="stats-numbers">
                    <strong>Stats:</strong> ${memberCount} members, ${topicCount} topics, ${postCount} posts. 
                    <strong>Date:</strong> ${dateStr} at ${timeStr}
                </div>
            </div>
        `;
        
        const header = document.querySelector('.App-header');
        if (header && !document.querySelector('.ForumStats')) {
            header.insertAdjacentHTML('afterend', statsHTML);
        }
    };
    
    // Search box functionality
    IndexPage.prototype.addSearchBox = function() {
        const searchHTML = `
            <div class="Search">
                <input type="text" placeholder="Search" id="forum-search">
            </div>
        `;
        
        const stats = document.querySelector('.ForumStats');
        if (stats && !document.querySelector('.Search')) {
            stats.insertAdjacentHTML('afterend', searchHTML);
            
            const searchInput = document.getElementById('forum-search');
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    const query = e.target.value;
                    if (query.length > 2) {
                        m.route.set(app.route('index'), { q: query });
                    } else if (query.length === 0) {
                        m.route.set(app.route('index'));
                    }
                });
            }
        }
    };
    
    // Section title bar
    IndexPage.prototype.addSectionTitle = function() {
        const forumName = app.forum.attribute('title') || 'CRYPTOFX';
        const titleHTML = `
            <div class="SectionTitle">
                ${forumName.toUpperCase()} FORUMS
            </div>
        `;
        
        const search = document.querySelector('.Search');
        if (search && !document.querySelector('.SectionTitle')) {
            search.insertAdjacentHTML('afterend', titleHTML);
        }
    };
    
    // Category links from tags
    IndexPage.prototype.addCategoryLinks = function() {
        const tags = app.store.all('tags').filter(tag => !tag.parent());
        
        if (tags.length > 0 && !document.querySelector('.CategoryLinks')) {
            let categoryHTML = '<div class="CategoryLinks">';
            
            tags.forEach((tag, index) => {
                categoryHTML += `<a href="${app.route('tag', { tags: tag.slug() })}">${tag.name()}</a>`;
                if (index < tags.length - 1) {
                    categoryHTML += ', ';
                }
            });
            
            categoryHTML += '</div>';
            
            const sectionTitle = document.querySelector('.SectionTitle');
            if (sectionTitle) {
                sectionTitle.insertAdjacentHTML('afterend', categoryHTML);
            }
        }
    };
    
    // Footer navigation links
    IndexPage.prototype.addFooterLinks = function() {
        const footerHTML = `
            <div class="FooterLinks">
                <a href="#">Latest News</a> • 
                <a href="#">Twitter</a> • 
                <a href="#">Facebook</a> • 
                <a href="#">How To Advertise</a>
            </div>
        `;
        
        const discussionList = document.querySelector('.DiscussionList');
        if (discussionList && !document.querySelector('.FooterLinks')) {
            discussionList.insertAdjacentHTML('afterend', footerHTML);
        }
    };
    
    console.log('CryptoFX Frontpage v1.0.0 loaded successfully!');
});
