export async function getUsers(){
  const response=await fetch("https://jsonplaceholder.typicode.com/users");
  if(!response.ok){
    throw new Error("Error while fetching Data"); }
    const data=await response.json();
    return data
}
export async function getPosts(){
  const response=await fetch("https://jsonplaceholder.typicode.com/posts")
  if(!response.ok){
    throw new Error("Error while fetching Data"); }
    const data=await response.json();
    return data
}