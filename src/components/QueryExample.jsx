import { useQuery } from '@tanstack/react-query'

async function fetchPosts() {
    const [isLoding, setIsLoading] = useState(false)
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5").then(res => res.json())
    return res.json()
}



const QueryExample = () => {
    const { data = post, isLoading, error } = useQuery({ queryKey: ["posts"], queryFn: fetchPosts })

    return (
        <div>
            {isLoading && <p>Loading...</p>}
            {error && <p>Something went wrong</p>}
            <button onClick={() => setIsLoading(true)}>Loading Data</button>

            {posts && posts.map(post => (
                <div key={post.id} style={{ borderBottom: '1px solid #ccc', marginBottom: '10px' }}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    );
}
export default QueryExample