# My Blog Website

A simple blog website connected to Supabase for storing and displaying blog posts. No authentication required for viewing posts.

## Setup Instructions

1. **Create a Supabase Project:**
   - Go to [supabase.com](https://supabase.com) and sign up for a free account.
   - Create a new project.

2. **Set up the Database:**
   - In your Supabase dashboard, go to the SQL Editor.
   - Run the following SQL to create a `posts` table:
     ```sql
     CREATE TABLE posts (
         id SERIAL PRIMARY KEY,
         title TEXT NOT NULL,
         content TEXT NOT NULL,
         created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
     );
     ```
   - To make it publicly readable (since no auth), go to Authentication > Policies, and create a policy for the `posts` table allowing SELECT for anonymous users.

3. **Get Your Supabase Credentials:**
   - In your Supabase dashboard, go to Settings > API.
   - Copy the Project URL and the anon public key.

4. **Update the Code:**
   - Open `script.js` and replace `YOUR_SUPABASE_URL` with your Project URL.
   - Replace `YOUR_SUPABASE_ANON_KEY` with your anon public key.

5. **Add Sample Data:**
   - In Supabase dashboard, go to Table Editor > posts, and insert some sample posts.

6. **Run the Website:**
   - Open `index.html` in your browser.
   - The posts should load from Supabase.

## Features

- Displays blog posts from Supabase.
- Responsive design.
- No authentication required.

## Technologies Used

- HTML, CSS, JavaScript
- Supabase (free tier)
