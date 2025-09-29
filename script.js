// Replace with your Supabase URL and anon key
const SUPABASE_URL = 'https://garwylqqokreptpibick.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdhcnd5bHFxb2tyZXB0cGliaWNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkxNDc3MTcsImV4cCI6MjA3NDcyMzcxN30.bn6-LMJvgRyQU_yC1jmUruW3hqw084xCXjIABdDHVOY';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function fetchPosts() {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching posts:', error);
        return;
    }

    displayPosts(data);
}

function displayPosts(posts) {
    const container = document.getElementById('posts-container');
    container.innerHTML = '';

    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post';
        const truncatedContent = post.content.length > 100 ? post.content.substring(0, 100) + '...' : post.content;
        const isTruncated = post.content.length > 100;
        postElement.innerHTML = `
            <h2>${post.title}</h2>
            <p class="post-content">${truncatedContent}</p>
            ${isTruncated ? '<button class="read-more-btn">Read More</button>' : ''}
            <small>By ${post.author} on ${new Date(post.created_at).toLocaleDateString()}</small>
        `;
        if (isTruncated) {
            const readMoreBtn = postElement.querySelector('.read-more-btn');
            const contentP = postElement.querySelector('.post-content');
            readMoreBtn.addEventListener('click', () => {
                if (contentP.textContent.endsWith('...')) {
                    contentP.textContent = post.content;
                    readMoreBtn.textContent = 'Read Less';
                } else {
                    contentP.textContent = truncatedContent;
                    readMoreBtn.textContent = 'Read More';
                }
            });
        }
        container.appendChild(postElement);
    });
}

// Handle form submission to add new post
document.getElementById('add-post-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('post-title').value;
    const author = document.getElementById('post-author').value;
    const content = document.getElementById('post-content').value;

    const { data, error } = await supabase
        .from('posts')
        .insert([{ title, content, author }]);

    if (error) {
        console.error('Error adding post:', error);
        alert('Error adding post. Please try again.');
    } else {
        // Clear form
        document.getElementById('post-title').value = '';
        document.getElementById('post-author').value = '';
        document.getElementById('post-content').value = '';
        // Refresh posts
        fetchPosts();
    }
});

// Load posts on page load
window.addEventListener('load', fetchPosts);
