import { useEffect, useState } from 'react';
import { createClient } from '../utils/supabase/client';
import Navigation from '../components/Navigation';

interface Todo {
  id: string;
  name: string;
}

export default function SupabaseTestPage() {
  const [todos, setTodos] = useState<Todo[] | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchTodos() {
      const { data } = await supabase.from('todos').select();
      setTodos(data as Todo[]);
      setLoading(false);
    }
    fetchTodos();
  }, [supabase]);

  return (
    <div className="bg-surface text-on-surface min-h-screen pb-32">
      <header className="px-8 py-4 border-b border-outline-variant/10">
        <h1 className="text-xl font-bold text-primary font-headline uppercase">Supabaseのテスト (Supabase Test)</h1>
      </header>

      <main className="max-w-xl mx-auto px-6 py-12">
        <div className="bg-white rounded-xl p-8 shadow-sm border border-outline-variant/10">
          <h2 className="text-2xl font-bold mb-6 font-headline">Todoローカルデータ (Todos Local Data)</h2>
          
          {loading ? (
            <div className="flex justify-center p-8">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <ul className="space-y-4">
              {todos?.length ? (
                todos.map((todo) => (
                  <li key={todo.id} className="p-4 bg-surface-container-low rounded-lg border border-outline-variant/5">
                    {todo.name}
                  </li>
                ))
              ) : (
                <div className="text-center py-8 text-on-surface-variant italic">
                  Todoが見つかりません。Supabaseに'todos'テーブルが存在することを確認してください (No todos found. Make sure your 'todos' table exists in Supabase.)
                </div>
              )}
            </ul>
          )}
        </div>
      </main>

      <Navigation activeTab="dashboard" />
    </div>
  );
}
