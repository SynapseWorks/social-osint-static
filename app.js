// Static Social OSINT generator
//
// This script builds profile or search URLs for a set of social media
// platforms without relying on an external API.  Enter a username or a first
// and last name, select the platforms to target, and click the button to
// generate links.

const form = document.getElementById('searchForm');
const usernameInput = document.getElementById('username');
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const resultsEl = document.getElementById('results');
const statusEl = document.getElementById('status');

// URL templates for each platform. For username lookups, URLs go directly
// to the profile. For name lookups, a Google search query is generated
// containing the platform name for context.  The templates use
// ``$username``, ``$firstname``, and ``$lastname`` placeholders.
const templates = {
    twitter: {
        username: 'https://twitter.com/$username',
        name: 'https://www.google.com/search?q=$firstname+$lastname+twitter'
    },
    instagram: {
        username: 'https://www.instagram.com/$username',
        name: 'https://www.google.com/search?q=$firstname+$lastname+instagram'
    },
    facebook: {
        username: 'https://www.facebook.com/$username',
        name: 'https://www.google.com/search?q=$firstname+$lastname+facebook'
    },
    tiktok: {
        username: 'https://www.tiktok.com/@$username',
        name: 'https://www.google.com/search?q=$firstname+$lastname+tiktok'
    },
    github: {
        username: 'https://github.com/$username',
        name: 'https://www.google.com/search?q=$firstname+$lastname+github'
    },
    linkedin: {
        username: 'https://www.linkedin.com/in/$username',
        name: 'https://www.google.com/search?q=$firstname+$lastname+linkedin'
    },
    youtube: {
        username: 'https://www.youtube.com/@$username',
        name: 'https://www.google.com/search?q=$firstname+$lastname+youtube'
    },
    reddit: {
        username: 'https://www.reddit.com/user/$username',
        name: 'https://www.google.com/search?q=$firstname+$lastname+reddit'
    }
};

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = usernameInput.value.trim();
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const checkedPlatforms = Array.from(
        document.querySelectorAll('#platforms input[type="checkbox"]:checked')
    ).map((checkbox) => checkbox.value);

    resultsEl.innerHTML = '';
    statusEl.textContent = '';
    if (!username && !(firstName && lastName)) {
        statusEl.textContent = 'Please enter a username or both first and last name.';
        return;
    }
    if (checkedPlatforms.length === 0) {
        statusEl.textContent = 'Please select at least one platform.';
        return;
    }
    // For each selected platform, build the appropriate URL
    checkedPlatforms.forEach((platform) => {
        const tpl = templates[platform];
        let url;
        if (username) {
            url = tpl.username.replace('$username', encodeURIComponent(username));
        } else {
            url = tpl.name
                .replace('$firstname', encodeURIComponent(firstName))
                .replace('$lastname', encodeURIComponent(lastName));
        }
        const li = document.createElement('li');
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.textContent = `${platform.charAt(0).toUpperCase() + platform.slice(1)} – ${url}`;
        anchor.target = '_blank';
        li.appendChild(anchor);
        resultsEl.appendChild(li);
    });
});