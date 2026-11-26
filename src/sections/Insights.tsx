import { Link } from 'react-router-dom'
import { articles, articleTopics } from '../data/articles'
import { Fold, Tags, Photo, Pending } from '../components/UI'
export default function Insights() {
  return (
    <Fold
      id="insights"
      en="Insights"
      zh="个人思想与文章"
      summary={articles.length ? '浏览文章' : '文章待更新'}
    >
      {articles.length ? (
        articles.map((a) => (
          <Link
            className="article-preview"
            key={a.slug}
            to={'/articles/' + a.slug}
          >
            {a.cover && <Photo src={a.cover} alt={a.title} />}
            <small>
              {a.category} · {a.date}
            </small>
            <h3>{a.title}</h3>
            <p>{a.summary}</p>
          </Link>
        ))
      ) : (
        <>
          <Pending>文章尚未发布，预留写作方向如下。</Pending>
          <Tags items={articleTopics} />
        </>
      )}
    </Fold>
  )
}
