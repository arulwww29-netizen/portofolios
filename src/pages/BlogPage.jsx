import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Tag } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import TextReveal from '../components/TextReveal';
import './BlogPage.css';

export default function BlogPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => {
        setArticles(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  return (
    <PageTransition>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Blog</span>
          <TextReveal text="Thoughts & Insights" as="h1" className="page-hero__title" delay={0.2} />
          <p className="page-hero__subtitle">
            Sharing my knowledge and experience in web development, design, and technology.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {articles.map((article, i) => (
              <SectionReveal key={article.id} delay={i * 0.1} variant="fade-up">
                <Link to={`/blog/${article.slug}`} className="blog-card-link">
                  <motion.article
                    className="blog-card"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="blog-card__image">
                      <div className="blog-card__image-placeholder">
                        <span className="blog-card__image-text">{article.title.charAt(0)}</span>
                      </div>
                    </div>
                    <div className="blog-card__body">
                      <div className="blog-card__meta">
                        <span className="blog-card__date">
                          {new Date(article.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                        <span className="blog-card__read-time">
                          <Clock size={12} />
                          {article.readTime}
                        </span>
                      </div>
                      <h3 className="blog-card__title">{article.title}</h3>
                      <p className="blog-card__excerpt">{article.excerpt}</p>
                      <div className="blog-card__footer">
                        <div className="blog-card__tags">
                          {article.tags.slice(0, 2).map(tag => (
                            <span className="blog-card__tag" key={tag}>
                              <Tag size={10} />
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="blog-card__read-more">
                          Read more <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
