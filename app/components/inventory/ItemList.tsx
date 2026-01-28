import { Package, Trash2, Edit, AlertTriangle } from 'lucide-react';
import { useInventory } from '@/contexts/InventoryContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ItemList() {
  const { items, deleteItem, getCategoryName } = useInventory();

  const getStockStatus = (quantity: number) => {
    if (quantity === 0) return { label: 'Out of Stock', color: 'bg-destructive/10 text-destructive' };
    if (quantity <= 10) return { label: 'Low Stock', color: 'bg-warning/10 text-warning' };
    return { label: 'In Stock', color: 'bg-success/10 text-success' };
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mb-4">
          <Package className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No Items Yet</h3>
        <p className="text-muted-foreground max-w-sm">
          Add your first inventory item. Make sure you have at least one category created first.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden animate-fade-in">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Item</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Category</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Quantity</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Price</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Status</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => {
              const status = getStockStatus(item.quantity);
              
              return (
                <tr
                  key={item.id}
                  className={cn(
                    "border-b border-border/50 hover:bg-secondary/30 transition-colors",
                    index % 2 === 0 ? "bg-card" : "bg-secondary/10"
                  )}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                        <Package className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium text-foreground">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-muted-foreground">{getCategoryName(item.categoryId)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {item.quantity <= 10 && item.quantity > 0 && (
                        <AlertTriangle className="w-4 h-4 text-warning" />
                      )}
                      <span className={cn(
                        "font-medium",
                        item.quantity === 0 ? "text-destructive" : 
                        item.quantity <= 10 ? "text-warning" : "text-foreground"
                      )}>
                        {item.quantity}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-foreground font-medium">${item.price.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-3 py-1 rounded-full text-xs font-medium", status.color)}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteItem(item.id)}
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
