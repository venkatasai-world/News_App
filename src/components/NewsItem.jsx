

const NewsItem = ({ title, description, url, urlToImage }) => {
  const slicedDescription = description ? description.slice(0, 100) + (description.length > 100 ? '...' : '') : 'No description available';
  const slicedTitle = title ? title.slice(0, 50) + (title.length > 50 ? '...' : '') : 'No title';

  return (
    <div className="card h-100" style={{ minHeight: "400px" }}>
      <img src={urlToImage || 'https://via.placeholder.com/345x180'} className="card-img-top" alt="news" style={{ height: '180px', objectFit: 'cover' }} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{slicedTitle}</h5>
        <p className="card-text flex-grow-1">{slicedDescription}</p>
        <a href={url} className="btn btn-primary mt-auto" target="_blank" rel="noopener noreferrer">
          Read More
        </a>
      </div>
    </div>
  )
}

export default NewsItem
