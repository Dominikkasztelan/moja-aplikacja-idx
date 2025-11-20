import { useParams } from 'react-router-dom';

export default function CategoryPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h1 className="text-4xl font-bold">Category Page</h1>
      <p className="text-lg text-muted-foreground mt-2">You have navigated to category with ID: {id}</p>
    </div>
  );
}