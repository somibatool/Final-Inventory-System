import { useState } from 'react';
import { Package, FolderOpen, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CategoryList } from '@/components/inventory/CategoryList';
import { ItemList } from '@/components/inventory/ItemList';
import { CategoryForm } from '@/components/inventory/CategoryForm';
import { ItemForm } from '@/components/inventory/ItemForm';
import { cn } from '@/lib/utils';
import type { MetaFunction } from '@remix-run/node';

export const meta: MetaFunction = () => {
  return [
    { title: "Culinary Cart - Inventory" },
    { name: "description", content: "Manage your inventory" },
  ];
};

type ActiveTab = 'items' | 'categories';

export default function Inventory() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('items');
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [showItemForm, setShowItemForm] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Tab Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-3">
          <Button
            onClick={() => setActiveTab('items')}
            className={cn(
              "gap-2 px-6 py-5 rounded-xl transition-all duration-200",
              activeTab === 'items'
                ? "gradient-primary shadow-lg"
                : "bg-card border border-border text-foreground hover:bg-secondary"
            )}
          >
            <Package className="w-5 h-5" />
            Items
          </Button>
          <Button
            onClick={() => setActiveTab('categories')}
            className={cn(
              "gap-2 px-6 py-5 rounded-xl transition-all duration-200",
              activeTab === 'categories'
                ? "gradient-primary shadow-lg"
                : "bg-card border border-border text-foreground hover:bg-secondary"
            )}
          >
            <FolderOpen className="w-5 h-5" />
            Categories
          </Button>
        </div>

        {/* Add Button */}
        <Button
          onClick={() => activeTab === 'items' ? setShowItemForm(true) : setShowCategoryForm(true)}
          className="gap-2 px-5 py-5 rounded-xl gradient-primary shadow-lg hover:opacity-90 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          Add {activeTab === 'items' ? 'Item' : 'Category'}
        </Button>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === 'items' ? <ItemList /> : <CategoryList />}
      </div>

      {/* Forms */}
      {showCategoryForm && <CategoryForm onClose={() => setShowCategoryForm(false)} />}
      {showItemForm && <ItemForm onClose={() => setShowItemForm(false)} />}
    </div>
  );
}
