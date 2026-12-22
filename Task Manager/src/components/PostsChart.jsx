import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
function PostsChart({ userPosts }) {
  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={userPosts}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="postsCount" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
export default PostsChart;