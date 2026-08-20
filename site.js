async function loadCommits() {
    const commitsDiv = document.getElementById('commits');
    
    if (!commitsDiv) {
        return;
    }
    
    try {
        const response = await fetch('https://api.github.com/users/hrydxd/events');
        const events = await response.json();
        
        const commits = [];
        
        for (let event of events) {
            if (event.type === 'PushEvent') {
                for (let commit of event.payload.commits) {
                    commits.push({
                        message: commit.message,
                        date: event.created_at,
                        repo: event.repo.name
                    });
                }
            }
        }
        
        if (commits.length === 0) {
            commitsDiv.innerHTML = '<p style="color:#888;">No recent commits</p>';
            return;
        }
        
        let html = '';
        
        for (let commit of commits.slice(0, 10)) {
            const date = new Date(commit.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
            
            html += `
                <div class="commit-item">
                    <div class="commit-message">${commit.message}</div>
                    <div class="commit-date">${date} · ${commit.repo}</div>
                </div>
            `;
        }
        
        commitsDiv.innerHTML = html;
        
    } catch (error) {
        commitsDiv.innerHTML = '<p style="color:#888;">Failed to load commits</p>';
    }
}

loadCommits();