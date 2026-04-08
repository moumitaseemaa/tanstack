// import { useQuery } from '@tanstack/react-query';


// const fetchPosts = async () => {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
//   if (!response.ok) throw new Error('Network response was not ok');
//   return response.json();
// };

// function App() {
//   // useQuery handles loading, error, and data for you
//   const { data, isLoading, isError, error, refetch } = useQuery({
//     queryKey: ['posts'], // Unique key for caching
//     queryFn: fetchPosts,  // The function that gets the data
//     staleTime: 10000,    // Keep data "fresh" for 10 seconds
//   });

//   if (isLoading) return <p>Loading data...</p>;
//   if (isError) return <p>Error: {error.message}</p>;

//   return (
//     <div style={{ padding: '20px' }}>
//       <h1>TanStack Query Posts</h1>
//       <button onClick={() => refetch()}>Refresh Data</button>
      
//       <ul>
//         {data.map((post) => (
//           <li key={post.id}>
//             <strong>{post.title}</strong>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// --- API Functions ---
const fetchPosts = () => fetch('https://jsonplaceholder.typicode.com/posts?_limit=5').then(res => res.json());

const createPost = (newPost) => 
  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(newPost),
    headers: { 'Content-type': 'application/json' },
  }).then(res => res.json());

const updatePost = (id) => 
  fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ title: 'Updated Title' }),
    headers: { 'Content-type': 'application/json' },
  }).then(res => res.json());

const deletePost = (id) => 
  fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, { method: 'DELETE' }).then(res => res.json());


function App() {
  const queryClient = useQueryClient();

  // 1. GET Query
  const { data: posts, isLoading } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts
  });

  // 2. POST Mutation (Create)
  const addMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries(['posts']);
      alert('Post Created Successfully!');
    }
  });

  // 3. PUT Mutation (Update)
  const updateMutation = useMutation({
    mutationFn: updatePost,
    onSuccess: () => {
      queryClient.invalidateQueries(['posts']);
      alert('Post Updated!');
    }
  });

  // 4. DELETE Mutation (Delete)
  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries(['posts']);
      alert('Post Deleted!');
    }
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>TanStack Query CRUD</h1>

      {/* CREATE BUTTON */}
      <button 
        onClick={() => addMutation.mutate({ title: 'New Post', body: 'Content' })}
        disabled={addMutation.isPending}
      >
        {addMutation.isPending ? 'Adding...' : 'Add New Post'}
      </button>

      <ul>
        {posts.map(post => (
          <li key={post.id} style={{ marginBottom: '10px' }}>
            {post.title} 
            
            {/* UPDATE BUTTON */}
            <button onClick={() => updateMutation.mutate(post.id)} style={{ marginLeft: '10px' }}>
              Update
            </button>

            {/* DELETE BUTTON */}
            <button onClick={() => deleteMutation.mutate(post.id)} style={{ color: 'red', marginLeft: '5px' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;