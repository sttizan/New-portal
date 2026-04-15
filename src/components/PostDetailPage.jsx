import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate(); // Артқа қайту үшін

  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [news, setNews] = useState({});

  // 1. Постты алу (Fetch арқылы)
  useEffect(() => {
    async function fetchPost() {
      try {
        const response = await fetch(`https://4724095e20db54e1.mokky.dev/susumber/${id}`);
        if (!response.ok) throw new Error("Пост табылмады");
        const data = await response.json();
        setNews(data);
      } catch (error) {
        console.error("Ошибка при получении поста:", error);
      }
    }
    fetchPost();
  }, [id]);

  // 2. Комментарий жіберу (Fetch POST арқылы)
  async function SubmitComment(e) {
    e.preventDefault();

    if (!commentText.trim()) {
      setSubmitMessage('Комментарий бос болмауы керек');
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('Жіберілуде...');

    try {
      const commentUrl = 'https://4724095e20db54e1.mokky.dev/coments';
      const commentData = {
        postId: id,
        text: commentText,
        createdAt: new Date().toISOString()
      };

      const response = await fetch(commentUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(commentData),
      });

      if (!response.ok) throw new Error("Жіберу мүмкін болмады");

      setSubmitMessage("Комментарий сәтті қосылды!");
      setCommentText('');
    } catch (error) {
      console.error("Ошибка при отправке:", error);
      setSubmitMessage("Жіберу кезінде қате шықты");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container">
      {/* Артқа қайту батырмасы - Фигмадағыдай */}
      <button onClick={() => navigate(-1)} className="back-button" style={{ marginBottom: '20px', cursor: 'pointer' }}>
        ← Назад
      </button>

      <div className="post-detail-content">
        <h1>{news.title}</h1>
        <p style={{ color: '#888', fontSize: '14px' }}>{news.date} | {news.category}</p>
        
        {/* Суреттің атауы баха базасында 'imageUrl' болуы мүмкін, соны тексер */}
        {(news.image || news.imageUrl) && (
          <img 
            src={news.image || news.imageUrl} 
            alt={news.title} 
            style={{ width: '100%', borderRadius: '10px', margin: '20px 0' }} 
          />
        )}
        
        <p className="post-description" style={{ lineHeight: '1.6' }}>
          {news.description || "Мұнда мақаланың толық мәтіні болады..."}
        </p>

        <hr style={{ margin: '40px 0' }} />

        {/* Комментарий формасы */}
        <section className="comment-section">
          <h3>Пікір қалдыру</h3>
          <form onSubmit={SubmitComment}>
            <textarea 
              placeholder="Пікіріңізді жазыңыз..."
              style={{ width: '100%', height: '100px', padding: '10px', borderRadius: '5px' }}
              value={commentText} 
              onChange={(e) => setCommentText(e.target.value)} 
            ></textarea>
            <br />
            <button 
              type="submit" 
              className="nav-cart-btn" // Бахандидегі стильді қолданамыз
              disabled={isSubmitting}
              style={{ marginTop: '10px', padding: '10px 20px', border: 'none', borderRadius: '5px', backgroundColor: '#e74c3c', color: 'white' }}
            >
              {isSubmitting ? 'Жіберілуде...' : 'Отправить'}
            </button>
          </form>

          {submitMessage && (
            <p style={{ color: submitMessage.includes('қате') ? 'red' : 'green', marginTop: '10px' }}>
              {submitMessage}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

export default PostDetailPage;