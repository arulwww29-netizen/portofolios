import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import './BlogDetailPage.css';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/blog/${slug}`)
      .then(res => res.json())
      .then(data => {
        setArticle(data);
        setLoading(false);
      })
      .catch(console.error);
  }, [slug]);

  if (loading) {
    return (
      <PageTransition>
        <div className="blog-detail-loading">
          <div className="spinner" />
        </div>
      </PageTransition>
    );
  }

  if (!article) {
    return (
      <PageTransition>
        <div className="blog-detail-error container">
          <h2>Article not found</h2>
          <Link to="/blog" className="btn-outline">Back to Blog</Link>
        </div>
      </PageTransition>
    );
  }

  // Simple markdown-to-HTML (handles ##, ```, **, -, numbered lists)
  const renderContent = (content) => {
    const lines = content.split('\n');
    const elements = [];
    let inCodeBlock = false;
    let codeContent = '';
    let codeLanguage = '';

    lines.forEach((line, i) => {
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          elements.push(
            <pre key={i} className="blog-code-block">
              <code>{codeContent.trim()}</code>
            </pre>
          );
          codeContent = '';
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
          codeLanguage = line.replace('```', '');
        }
        return;
      }

      if (inCodeBlock) {
        codeContent += line + '\n';
        return;
      }

      if (line.startsWith('## ')) {
        elements.push(<h2 key={i} className="blog-content__h2">{line.replace('## ', '')}</h2>);
      } else if (line.startsWith('### ')) {
        elements.push(<h3 key={i} className="blog-content__h3">{line.replace('### ', '')}</h3>);
      } else if (line.startsWith('- **')) {
        const match = line.match(/- \*\*(.+?)\*\*(.*)$/);
        if (match) {
          elements.push(
            <li key={i} className="blog-content__li">
              <strong>{match[1]}</strong>{match[2]}
            </li>
          );
        }
      } else if (line.startsWith('- ')) {
        elements.push(
          <li key={i} className="blog-content__li">{line.replace('- ', '')}</li>
        );
      } else if (/^\d+\.\s/.test(line)) {
        const text = line.replace(/^\d+\.\s/, '');
        const match = text.match(/\*\*(.+?)\*\*(.*)$/);
        if (match) {
          elements.push(
            <li key={i} className="blog-content__li blog-content__li--ordered">
              <strong>{match[1]}</strong>{match[2]}
            </li>
          );
        } else {
          elements.push(
            <li key={i} className="blog-content__li blog-content__li--ordered">{text}</li>
          );
        }
      } else if (line.trim() === '') {
        elements.push(<br key={i} />);
      } else {
        // Handle inline code and bold
        const processed = line
          .replace(/`([^`]+)`/g, '<code class="blog-inline-code">$1</code>')
          .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        elements.push(
          <p key={i} className="blog-content__p" dangerouslySetInnerHTML={{ __html: processed }} />
        );
      }
    });

    return elements;
  };

  return (
    <PageTransition>
      <article className="blog-detail">
        <div className="container">
          {/* Back Link */}
          <SectionReveal>
            <Link to="/blog" className="blog-detail__back">
              <ArrowLeft size={16} />
              <span>Back to Blog</span>
            </Link>
          </SectionReveal>

          {/* Header */}
          <SectionReveal delay={0.1}>
            <header className="blog-detail__header">
              <div className="blog-detail__meta">
                <span className="blog-detail__date">
                  <Calendar size={14} />
                  {new Date(article.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="blog-detail__read-time">
                  <Clock size={14} />
                  {article.readTime}
                </span>
              </div>
              <h1 className="blog-detail__title">{article.title}</h1>
              <div className="blog-detail__tags">
                {article.tags.map(tag => (
                  <span className="blog-detail__tag" key={tag}>
                    <Tag size={12} />
                    {tag}
                  </span>
                ))}
              </div>
            </header>
          </SectionReveal>

          {/* Content */}
          <SectionReveal delay={0.2}>
            <div className="blog-detail__content blog-content">
              {renderContent(article.content)}
            </div>
          </SectionReveal>
        </div>
      </article>
    </PageTransition>
  );
}
