import { MenuCategory } from '../data/menuData';
import { CategoryIllustration, TiletDivider } from './CategoryIllustration';
import { DishPhotoBanner } from './DishPhotoBanner';

interface CategoryMedia {
  src: string;
  alt: string;
  caption: string;
}

const CATEGORY_MEDIA: Record<string, CategoryMedia> = {
  breakfast: {
    src: '/src/assets/images/dish_breakfast_platter_1797589532041.jpg',
    alt: 'Chechebsa, golden Fetira with honey, and scrambled eggs served on stoneware',
    caption: 'Breakfast & Classics · Freshly prepared every morning',
  },
  fish: {
    src: '/src/assets/images/dish_fish_salad_1797589532081.jpg',
    alt: 'Golden pan-seared fish tibs with rosemary and charred lemon beside fresh avocado salad',
    caption: 'Fresh Fish & Garden Salads · Pan-seared to order',
  },
  burgers: {
    src: '/src/assets/images/dish_burger_pizza_1797589533233.jpg',
    alt: 'Double beef cheeseburger on brioche beside wood-fired mozzarella pizza',
    caption: 'House Burgers & Hand-Stretched Pizza',
  },
  'baroc-special-foods': {
    src: '/src/assets/images/dish_baroc_special_foods_1797589533022.jpg',
    alt: 'Sizzling Ethiopian Shekla Tibs in a clay pot alongside hand-minced Special Kitfo with ayib and gomen',
    caption: 'Baroc Special Foods · Traditional Shekla Tibs & Kitfo',
  },
  'hot-beverages': {
    src: '/src/assets/images/drinks_coffee_juice_1797589534214.jpg',
    alt: 'Clay Jebena pouring fresh Ethiopian coffee beside layered mango, papaya, and avocado juices',
    caption: 'Jebena Buna, Fresh Juices & Café Classics',
  },
};

interface MenuSectionProps {
  category: MenuCategory;
  isSearching?: boolean;
  sectionRef: (el: HTMLElement | null) => void;
}

export function MenuSection({
  category,
  isSearching = false,
  sectionRef,
}: MenuSectionProps) {
  const media = !isSearching ? CATEGORY_MEDIA[category.id] : undefined;

  return (
    <section
      id={category.id}
      ref={sectionRef}
      aria-labelledby={`heading-${category.id}`}
      className="scroll-mt-[74px] pt-8 first:pt-4"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DEC9] bg-[#F4F1EA]">
            <CategoryIllustration categoryId={category.id} className="h-8 w-8" />
          </div>
          <div>
            <h2
              id={`heading-${category.id}`}
              className="font-display text-xl font-bold tracking-tight text-[#1A1A1A] sm:text-2xl"
            >
              {category.title}
            </h2>
          </div>
        </div>
        <span className="shrink-0 text-sm text-[#525252] tabular-nums">
          {category.items.length}{' '}
          {category.items.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      <TiletDivider className="mb-4 h-3 w-full" />

      {media && (
        <DishPhotoBanner
          src={media.src}
          alt={media.alt}
          caption={media.caption}
          categoryId={category.id}
        />
      )}

      <ul className="grid grid-cols-1 rounded-2xl border border-neutral-200/80 bg-white px-4 md:grid-cols-2 md:gap-x-10 md:px-6">
        {category.items.map((item) => (
          <li
            key={item.id}
            className="border-b border-neutral-200/75 py-4 last:border-b-0 md:last:border-b"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold leading-snug text-[#1A1A1A]">
                  {item.name}
                </h3>
                {item.description && (
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#525252]">
                    {item.description}
                  </p>
                )}
                {item.tags && item.tags.length > 0 && (
                  <p className="mt-1.5 text-xs font-medium tracking-wide text-[#1B4332]">
                    {item.tags.join(' · ')}
                  </p>
                )}
              </div>

              <div className="shrink-0 pt-0.5 text-right">
                <span className="font-display text-base font-bold text-[#1A1A1A] tabular-nums">
                  {item.price}
                </span>
                <span className="ml-1 text-xs font-medium text-[#525252]">
                  Birr
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
