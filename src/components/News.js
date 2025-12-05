import React, { Component } from 'react';
import NewsItem from './NewsItem';
import loading from './loading.gif';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';


export default class News extends Component {
  static defaultProps = {
    pageSize: 5,
    category: 'general'
  };


  static propTypes = {
    pageSize: PropTypes.number,
    category: PropTypes.string
  };


  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      page: 1,
      totalResults: 0,
      loading: false,
      hasMore: true,
      error: null
    };
  }


  componentDidMount() {
    this.fetchNews(1, true);
  }


  // Fetch news for a given page. If resetList is true, replace articles; else, append.
  fetchNews = async (page, resetList = false) => {
    this.setState({ loading: true, error: null });
    // Hardcoded country to 'us'
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=b3473c068bee4584ba2440cf99f3ce10&page=${page}&pageSize=${this.props.pageSize}`;
    try {
      const response = await fetch(url);
      const parsedData = await response.json();
      if (parsedData.status !== "ok") {
        throw new Error(parsedData.message || "Error fetching news");
      }
      // Filter out null/undefined articles
      const newArticles = (parsedData.articles || []).filter(a => a && a.title);
      let allArticles;
      if (resetList) {
        allArticles = newArticles;
      } else {
        // Prevent duplicates by URL
        const existingUrls = new Set(this.state.articles.map(a => a.url));
        allArticles = [
          ...this.state.articles,
          ...newArticles.filter(a => !existingUrls.has(a.url))
        ];
      }
      // If fewer articles than pageSize or no new articles, assume end of list
      const hasMore =
        newArticles.length === this.props.pageSize &&
        allArticles.length < parsedData.totalResults;


      this.setState({
        articles: allArticles,
        totalResults: parsedData.totalResults,
        page,
        hasMore,
        loading: false,
        error: null
      });
    } catch (err) {
      this.setState({ loading: false, error: err.message || "Unknown error" });
      console.error("News fetch error:", err);
    }
  };


  fetchMoreData = () => {
    if (!this.state.hasMore) return;
    this.fetchNews(this.state.page + 1, false);
  };


  render() {
    return (
      <div className="container my-3">
        <h1 className="text-center" style={{ margin: '35px 0px' }}>Top Headlines</h1>
        {this.state.error && (
          <div className="alert alert-danger text-center">{this.state.error}</div>
        )}
        
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.hasMore}
          loader={
            this.state.hasMore && (
              <div className="text-center">
                <img className="my-3" src={loading} alt="loading" style={{width:'50px' , height :' 50px'}}/>
              </div>
            )
          }
          endMessage={
            <p style={{ textAlign: 'center', margin: '2rem 0' }}>
              <b>Yay! You have seen all the news.</b>
            </p>
          }
        >
          <div className="container">
            <div className="row">
              {this.state.articles.map((element,idx) => (
                <div className="col-md-4" key={element.url||idx}>
                  <NewsItem
                    title={element.title ? element.title.slice(0, 45) : ""}
                    description={element.description ? element.description.slice(0, 88) : ""}
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                  />
                </div>
              ))}
            </div>
          </div>
        </InfiniteScroll>
      </div>
    );
  }
}
