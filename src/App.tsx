import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { hotelInfo, menuData } from './data/menuData';
import { CategoryJumpBar } from './components/CategoryJumpBar';
import { MenuSection } from './components/MenuSection';
import { MenuFooter } from './components/MenuFooter';
import { BackToTopButton } from './components/BackToTopButton';
import { BarocCrest, CategoryIllustration } from './components/CategoryIllustration';

interface HighlightCard {
  categoryId: string;
  label: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

const VISUAL_HIGHLIGHTS: HighlightCard[] = [
  {
    categoryId: 'breakfast',
    label: 'Breakfast',
    subtitle: 'Fetira, Chechebsa & Eggs',
    imageSrc: '/src/assets/images/dish_breakfast_platter_1797589532041.jpg',
    imageAlt: 'Chechebsa, golden Fetira with honey, and scrambled eggs',
  },
  {
    categoryId: 'baroc-special-foods',
    label: 'Baroc Specials',
    subtitle: 'Shekla Tibs & Kitfo',
    imageSrc: '/src/assets/images/dish_baroc_special_foods_1797589533022.jpg',
    imageAlt: 'Sizzling Shekla Tibs in clay pot with Special Kitfo',
  },
  {
    categoryId: 'burgers',
    label: 'Burgers & Pizza',
    subtitle: 'Grilled & Oven-Baked',
    imageSrc: '/src/assets/images/dish_burger_pizza_1797589533233.jpg',
    imageAlt: 'Double beef cheeseburger and artisan mozzarella pizza',
  },
  {
    categoryId: 'fish',
    label: 'Fish & Salads',
    subtitle: 'Pan-Seared & Fresh',
    imageSrc: '/src/assets/images/dish_fish_salad_1797589532081.jpg',
    imageAlt: 'Golden fish tibs with fresh avocado tomato salad',
  },
  {
    categoryId: 'hot-beverages',
    label: 'Jebena & Juices',
    subtitle: 'Coffee & Fresh Fruit',
    imageSrc: '/src/assets/images/drinks_coffee_juice_1797589534214.jpg',
    imageAlt: 'Ethiopian clay jebena coffee pouring beside fresh layered juices',
  },
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState(menuData[0].id);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [highlightErrors, setHighlightErrors] = useState<Record<string, boolean>>({});

  const searchInputRef = useRef<HTMLInputElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const isManualScrollRef = useRef(false);
  const manualScrollTimeoutRef = useRef<number | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return menuData;

    return menuData
      .map((category) => {
        const categoryMatches = category.title
          .toLowerCase()
          .includes(normalizedQuery);
        if (categoryMatches) return category;

        const matchingItems = category.items.filter((item) => {
          const nameMatch = item.name.toLowerCase().includes(normalizedQuery);
          const descMatch = item.description
            ?.toLowerCase()
            .includes(normalizedQuery);
          const tagMatch = item.tags?.some((tag) =>
            tag.toLowerCase().includes(normalizedQuery),
          );
          return nameMatch || descMatch || tagMatch;
        });

        return {
          ...category,
          items: matchingItems,
        };
      })
      .filter((category) => category.items.length > 0);
  }, [normalizedQuery]);

  const totalMatchingItems = useMemo(
    () =>
      filteredCategories.reduce(
        (sum, category) => sum + category.items.length,
        0,
      ),
    [filteredCategories],
  );

  // Track scroll position for back-to-top visibility and active category highlight
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 320);

      if (isManualScrollRef.current) return;

      const offset = 110;
      let currentId = filteredCategories[0]?.id ?? menuData[0].id;

      for (const category of filteredCategories) {
        const el = sectionRefs.current[category.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          currentId = category.id;
        } else {
          break;
        }
      }

      setActiveCategoryId((prev) => (prev === currentId ? prev : currentId));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filteredCategories]);

  // Keep active category valid when filtering
  useEffect(() => {
    if (
      filteredCategories.length > 0 &&
      !filteredCategories.some((c) => c.id === activeCategoryId)
    ) {
      setActiveCategoryId(filteredCategories[0].id);
    }
  }, [filteredCategories, activeCategoryId]);

  const scrollToSection = useCallback((categoryId: string) => {
    const el = sectionRefs.current[categoryId];
    if (!el) return;

    isManualScrollRef.current = true;
    if (manualScrollTimeoutRef.current !== null) {
      window.clearTimeout(manualScrollTimeoutRef.current);
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    el.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    manualScrollTimeoutRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
    }, 700);
  }, []);

  const handleSelectCategory = useCallback(
    (categoryId: string) => {
      setActiveCategoryId(categoryId);

      // If a search filter hid the tapped category, clear search first so jump never fails
      const isVisibleInFiltered = filteredCategories.some(
        (c) => c.id === categoryId,
      );

      if (!isVisibleInFiltered && normalizedQuery) {
        setSearchQuery('');
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            scrollToSection(categoryId);
          });
        });
      } else {
        scrollToSection(categoryId);
      }
    },
    [filteredCategories, normalizedQuery, scrollToSection],
  );

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  }, []);

  const handleBackToTop = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A]">
      {/* Compact Editorial Photo Hero & Search */}
      <header className="bg-white">
        <div className="mx-auto max-w-4xl px-4 pb-4 pt-3 sm:px-6 sm:pt-4">
          {/* Editorial Hero Card */}
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-[#1B4332]">
            <div className="relative h-40 w-full sm:h-48">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_baroc_feast_1797589532203.jpg"
                  alt="Baroc Hotel dining spread with clay jebena, fresh tropical juices, and sizzling tibs"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#1B4332] via-[#153628] to-[#0E241A]" />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <BarocCrest className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" />
                  <div>
                    <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {hotelInfo.name}
                    </h1>
                    <p className="text-xs font-medium text-white/90 sm:text-sm">
                      {hotelInfo.tagline}
                    </p>
                  </div>
                </div>

                <p className="hidden text-right text-xs font-medium text-white/85 sm:block">
                  {hotelInfo.currencyNote}
                </p>
              </div>
            </div>
          </div>

          {/* Simple Live Search Bar */}
          <div className="mt-3.5">
            <label htmlFor="menu-search" className="sr-only">
              Search menu
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#525252]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="menu-search"
                type="text"
                inputMode="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search menu..."
                autoComplete="off"
                className="min-h-[44px] w-full rounded-xl border border-neutral-200 bg-[#FAFAFA] py-2.5 pl-10 pr-12 text-base text-[#1A1A1A] placeholder:text-[#525252]/80 focus:border-[#1B4332] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="absolute right-0.5 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#525252] hover:text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-[#1B4332]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {normalizedQuery && (
              <p className="mt-2 text-xs text-[#525252]" aria-live="polite">
                {totalMatchingItems === 0
                  ? `No dishes found for "${searchQuery.trim()}"`
                  : `Showing ${totalMatchingItems} ${
                      totalMatchingItems === 1 ? 'item' : 'items'
                    } matching "${searchQuery.trim()}"`}
              </p>
            )}
          </div>

          {/* Visual Highlights Strip — tap any dish photo to jump to its section */}
          {!normalizedQuery && (
            <div className="mt-3.5">
              <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:-mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0">
                {VISUAL_HIGHLIGHTS.map((item) => {
                  const hasErr = highlightErrors[item.categoryId];
                  return (
                    <button
                      key={item.categoryId}
                      type="button"
                      onClick={() => handleSelectCategory(item.categoryId)}
                      className="group relative min-h-[44px] w-36 shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-[#F4F1EA] text-left transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:w-auto"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        {!hasErr ? (
                          <img
                            src={item.imageSrc}
                            alt={item.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setHighlightErrors((prev) => ({
                                ...prev,
                                [item.categoryId]: true,
                              }))
                            }
                            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-[#F4F1EA]">
                            <CategoryIllustration
                              categoryId={item.categoryId}
                              className="h-9 w-9"
                            />
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-2.5">
                          <span className="block font-display text-xs font-bold leading-tight text-white">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-white/80">
                            {item.subtitle}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Sticky Category Jump Bar */}
      <CategoryJumpBar
        categories={menuData}
        activeCategoryId={activeCategoryId}
        onSelectCategory={handleSelectCategory}
      />

      {/* Main Menu Content */}
      <main className="mx-auto max-w-4xl px-4 pb-8 pt-2 sm:px-6">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => (
            <MenuSection
              key={category.id}
              category={category}
              isSearching={Boolean(normalizedQuery)}
              sectionRef={(el) => {
                sectionRefs.current[category.id] = el;
              }}
            />
          ))
        ) : (
          <div className="my-12 rounded-2xl border border-neutral-200 bg-white px-6 py-10 text-center">
            <p className="font-display text-lg font-semibold text-[#1A1A1A]">
              No matching menu items
            </p>
            <p className="mt-1.5 text-sm text-[#525252]">
              Try searching for another dish, ingredient, or drink, or clear the
              search to view the full menu.
            </p>
            <button
              type="button"
              onClick={handleClearSearch}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              Clear search
            </button>
          </div>
        )}
      </main>

      <MenuFooter info={hotelInfo} />

      <BackToTopButton visible={showBackToTop} onClick={handleBackToTop} />
    </div>
  );
}
