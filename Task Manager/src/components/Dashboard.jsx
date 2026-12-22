import {useEffect,useState} from 'react'
import { getUsers } from "../api/dashboardApi";
import { getPosts } from "../api/dashboardApi";
import StatCard from './StatCard';
import PostsChart from './PostsChart';
function Dashboard(){
  const [users, setUsers] = useState([])
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const totalPosts=posts.length;
  const averagePosts =users.length > 0 ? posts.length / users.length: 0 ;
  const userPosts = users.map((user) => {
  const postsCount = posts.filter(
    (post) => post.userId === user.id
  ).length;

  return {
    name: user.name,
    postsCount: postsCount
  };
});
  useEffect(() => {
  async function fetchData() {
    try {
       const [userData,postData] = await Promise.all([getUsers(),getPosts()]);
       setUsers(userData);
       setPosts(postData)
    } catch (error) {
        setError(error.message)
    } finally {
        setLoading(false)
    }
  }
  fetchData()}, []);
    return (
    <div>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <StatCard title="Total Users" value={users.length} />
      <StatCard title="Total Posts" value={totalPosts} />
      <StatCard title="Average Posts per User" value={averagePosts} />
      <PostsChart userPosts={userPosts} />
    </div>);}
export default Dashboard