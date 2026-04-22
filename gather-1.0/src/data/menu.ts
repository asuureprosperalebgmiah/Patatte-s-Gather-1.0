import type { EventInfo, MenuCategory, MenuItem } from '../types/menu'

export const eventInfo: EventInfo = {
  title: 'Spring Launch Reception',
  date: 'Friday, May 16 at 6:30 PM',
  guestCount: 48,
  location: 'Riverside Loft, London',
}

export const vendorName = 'Capitol Catering'

export const menuTitle = 'Seasonal Catering Menu'

export const menuDescription =
  'A flexible event menu with crowd-friendly bites, mains, and desserts for casual celebrations and polished corporate evenings.'

export const menuCategories: MenuCategory[] = [
  {
    id: 'small-bites',
    name: 'Small Bites',
    description: 'Easy-to-share starters and welcome snacks for guests as they arrive.',
  },
  {
    id: 'main-plates',
    name: 'Main Plates',
    description: 'Hearty dishes designed for buffet service or plated event dinners.',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    description: 'Sweet finishes that work well for events, meetings, and celebrations.',
  },
]

export const menuItems: MenuItem[] = [
  {
    id: 'item-1',
    categoryId: 'small-bites',
    name: 'Roasted Tomato Crostini',
    description: 'Toasted sourdough with whipped ricotta, roasted tomatoes, and basil.',
    price: 7.5,
    imageUrl:
      'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'item-2',
    categoryId: 'small-bites',
    name: 'Citrus Prawn Cups',
    description: 'Chilled prawns with fennel slaw and citrus dressing in crisp cups.',
    price: 9,
    imageUrl:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'item-3',
    categoryId: 'main-plates',
    name: 'Herb Chicken Tray',
    description: 'Free-range chicken with rosemary potatoes and charred seasonal vegetables.',
    price: 18,
    imageUrl:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'item-4',
    categoryId: 'main-plates',
    name: 'Wild Mushroom Pasta',
    description: 'Creamy pasta with roasted mushrooms, spinach, and parmesan.',
    price: 16.5,
    imageUrl:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'item-5',
    categoryId: 'desserts',
    name: 'Mini Lemon Tarts',
    description: 'Bright lemon curd tarts with a crisp shell and soft whipped topping.',
    price: 6,
    imageUrl:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'item-6',
    categoryId: 'desserts',
    name: 'Chocolate Berry Cups',
    description: 'Dark chocolate mousse layered with fresh berries and cocoa crumble.',
    price: 6.5,
    imageUrl:
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80',
  },
]
