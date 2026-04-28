import { useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import FundCard from '@/components/FundCard';

export default function FundsListPage() {
  const [funds, setFunds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['All', 'Equity', 'Debt'];

  // ✅ FETCH FROM BACKEND (CORRECT URL)
  useEffect(() => {
    fetch('http://localhost:5001/api/funds')
      .then(res => {
        if (!res.ok) {
          throw new Error("API ERROR");
        }
        return res.json();
      })
      .then(data => {
        console.log("API DATA:", data);
        setFunds(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching funds:', err);
        setLoading(false);
      });
  }, []);

  // ✅ SIMPLE FILTER (ONLY WORKING FIELDS)
  const filtered = useMemo(() => {
    let filteredFunds = [...funds];

    if (search) {
      filteredFunds = filteredFunds.filter(f =>
        f.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== 'All') {
      filteredFunds = filteredFunds.filter(f => f.category === category);
    }

    return filteredFunds;
  }, [funds, search, category]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Explore Mutual Funds</h1>
        <p className="text-muted-foreground">
          Browse mutual funds from backend.
        </p>
      </div>

      {/* SEARCH + FILTER BUTTON */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
          <Input
            placeholder="Search funds..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters
        </Button>
      </div>

      {/* CATEGORY FILTER */}
      {showFilters && (
        <div className="mb-6 border p-4 rounded-lg">
          <p className="mb-2 font-medium">Category</p>
          <div className="flex gap-2">
            {categories.map(c => (
              <Badge
                key={c}
                onClick={() => setCategory(c)}
                className="cursor-pointer"
                variant={category === c ? 'default' : 'secondary'}
              >
                {c}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* COUNT */}
      <p className="mb-4">{filtered.length} funds found</p>

      {/* LOADING */}
      {loading ? (
        <div className="flex flex-col items-center py-20">
          <Loader2 className="animate-spin h-10 w-10 mb-4" />
          <p>Loading funds...</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(f => (
            <FundCard key={f.id} fund={f} />
          ))}
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && filtered.length === 0 && (
        <div className="text-center py-16">
          <p>No funds found</p>
        </div>
      )}
    </div>
  );
}