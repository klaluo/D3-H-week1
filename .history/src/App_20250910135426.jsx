function App() { 
  return <div>
    <h1>My Blog</h1>
    <BlogEntry title="React is Awesome" summary="ieuhflorem asdifuiadf adf fiajds "/>
    <BlogEntry title="Web Development Made Easy" summary="ieuhflorem asdifuiadf adf fiajds "/>
    <BlogEntry title="Coding is fun " summary="ieuhflorem asdifuiadf adf fiajds "/>
    <BlogEntry />
    <BlogEntry />
</div>
}

function BlogEntry (props) {
  const buttonLabel = "Read more...";

    return <div>
  <h1>React is </h1>
  <p>ieuhflorem asdifuiadf adf fiajds f</p>
  <button>Click me</button>
</div>

}
export default BlogEntry;

