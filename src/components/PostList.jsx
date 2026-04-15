import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import '../assets/style/style.css';
import PostCard from './PostCard';

function PostList() {
    const [news, setNews] = useState([]);
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const currentCategory = queryParams.get('category');

    useEffect(() => {
        async function fetchPosts() {
            try {
                let url = 'https://4724095e20db54e1.mokky.dev/susumber';
                if (currentCategory) {
                    url += `?category=${currentCategory}`;
                }

                // Axios-тың орнына стандартты fetch қолданамыз
                const response = await fetch(url);
                if (!response.ok) throw new Error('Деректерді алу мүмкін болмады');
                
                const data = await response.json();
                setNews(data);
            } catch (error) {
                console.error("Қате:", error);
            }
        }
        fetchPosts();
    }, [currentCategory]);

    return (
        <div className="posts-container">
            {news.length > 0 ? (
                news.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
                <div className="loading">Жүктелуде...</div>
            )}
        </div>
    );
}

export default PostList;