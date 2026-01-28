import { FolderOpen, Trash2, Package } from 'lucide-react';
import { useInventory } from '@/contexts/InventoryContext';
import { Button } from '@/components/ui/button';

export function CategoryList() {
  const { categories, items, deleteCategory } = useInventory();

  const getItemCount = (categoryId: string) => {
    return items.filter(item => item.categoryId === categoryId).length;
  };

  if (categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mb-4">
          <FolderOpen className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No Categories Yet</h3>
        <p className="text-muted-foreground max-w-sm">
          Start by adding your first category. Categories help organize your inventory items.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
      {categories.map((category) => {
        const itemCount = getItemCount(category.id);
        
        return (
          <div
            key={category.id}
            className="bg-card rounded-2xl p-5 border border-border shadow-card hover:shadow-card-hover transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <FolderOpen className="w-6 h-6 text-primary-foreground" />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => deleteCategory(category.id)}
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            
            <h4 className="text-lg font-semibold text-foreground mb-1">{category.name}</h4>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {category.description || 'No description provided'}
            </p>
            
            <div className="flex items-center gap-2 text-sm text-secondary-foreground bg-secondary rounded-lg px-3 py-2">
              <Package className="w-4 h-4" />
              <span>{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
