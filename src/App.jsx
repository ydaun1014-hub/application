import { useReducer } from 'react'
import './App.css'

const categories = ['전체', '전자기기', '패션', '생활용품', '식품']

const priceRanges = [
  { label: '전체 가격', min: 0, max: Infinity },
  { label: '1만원 이하', min: 0, max: 10000 },
  { label: '1만원~5만원', min: 10000, max: 50000 },
  { label: '5만원~10만원', min: 50000, max: 100000 },
  { label: '10만원 이상', min: 100000, max: Infinity },
]

const sortOptions = [
  { value: 'recommended', label: '추천순' },
  { value: 'priceLow', label: '낮은 가격순' },
  { value: 'priceHigh', label: '높은 가격순' },
  { value: 'rating', label: '평점순' },
  { value: 'reviews', label: '리뷰 많은 순' },
]

const products = [
  {
    id: 1,
    name: 'Airfit Running Sneakers',
    category: '패션',
    price: 89000,
    rating: 4.8,
    image: 'https://picsum.photos/seed/running-sneakers/600/450',
    tags: ['AI Pick', 'Lightweight', 'Daily Run'],
    description: 'Breathable knit sneakers with soft cushioning for commuting, walking, and light running.',
    reviews: [
      { user: 'Minji', rating: 5, comment: 'Comfortable enough for long walks.' },
      { user: 'Jaeho', rating: 4, comment: 'The fit is snug and the color is clean.' },
      { user: 'Olivia', rating: 5, comment: 'The cushioning feels great on busy days.' },
    ],
  },
  {
    id: 2,
    name: 'Minimal Daily Backpack',
    category: '패션',
    price: 64000,
    rating: 4.7,
    image: 'https://picsum.photos/seed/minimal-backpack/600/450',
    tags: ['Best', 'Laptop', 'Water Repellent'],
    description: 'A simple backpack with a laptop pocket and organized storage for work or school.',
    reviews: [
      { user: 'Sora', rating: 5, comment: 'It holds more than it looks.' },
      { user: 'Daniel', rating: 4, comment: 'Great for office outfits.' },
    ],
  },
  {
    id: 3,
    name: 'Noise Cancelling Headphones',
    category: '전자기기',
    price: 159000,
    rating: 4.9,
    image: 'https://picsum.photos/seed/headphones/600/450',
    tags: ['Premium', 'Wireless', 'Long Battery'],
    description: 'Wireless headphones tuned for clear calls, deep bass, and quiet focus time.',
    reviews: [
      { user: 'Hana', rating: 5, comment: 'The noise cancelling is excellent.' },
      { user: 'Leo', rating: 5, comment: 'Battery lasts through the whole week.' },
      { user: 'Chris', rating: 5, comment: 'Call quality is clear in noisy places.' },
      { user: 'Yujin', rating: 4, comment: 'Comfortable for long focus sessions.' },
    ],
  },
  {
    id: 4,
    name: 'Glow Serum Set',
    category: '생활용품',
    price: 42000,
    rating: 4.6,
    image: 'https://picsum.photos/seed/glow-serum/600/450',
    tags: ['New', 'Hydrating', 'Gift Set'],
    description: 'A gentle serum duo for a dewy finish and everyday skin hydration.',
    reviews: [
      { user: 'Yuna', rating: 5, comment: 'Light texture and no sticky feeling.' },
      { user: 'Mina', rating: 4, comment: 'Good value as a set.' },
    ],
  },
  {
    id: 5,
    name: 'Ceramic Mug Pair',
    category: '생활용품',
    price: 24900,
    rating: 4.5,
    image: 'https://picsum.photos/seed/ceramic-mugs/600/450',
    tags: ['Home Cafe', 'Set', 'Dishwasher Safe'],
    description: 'Two ceramic mugs with a calm matte finish for coffee, tea, and desk moments.',
    reviews: [
      { user: 'Arin', rating: 4, comment: 'The size is perfect for latte.' },
      { user: 'Noah', rating: 5, comment: 'Looks neat on the kitchen shelf.' },
    ],
  },
  {
    id: 6,
    name: 'Smart Watch Lite',
    category: '전자기기',
    price: 129000,
    rating: 4.7,
    image: 'https://picsum.photos/seed/smart-watch/600/450',
    tags: ['Sale', 'Fitness', 'Notifications'],
    description: 'A slim smart watch with activity tracking, message alerts, and all-day battery.',
    reviews: [
      { user: 'Jiwoo', rating: 5, comment: 'Easy to pair and simple to use.' },
      { user: 'Ethan', rating: 4, comment: 'Great basic fitness tracking.' },
    ],
  },
  {
    id: 7,
    name: 'Organic Cotton Shirt',
    category: '패션',
    price: 52000,
    rating: 4.4,
    image: 'https://picsum.photos/seed/cotton-shirt/600/450',
    tags: ['Eco', 'Regular Fit', 'Soft Touch'],
    description: 'A breathable cotton shirt with a relaxed silhouette for easy daily styling.',
    reviews: [
      { user: 'Claire', rating: 4, comment: 'Soft fabric and clean shape.' },
      { user: 'Hyun', rating: 4, comment: 'Works well under a jacket.' },
    ],
  },
  {
    id: 8,
    name: 'Wood Aroma Diffuser',
    category: '생활용품',
    price: 36000,
    rating: 4.8,
    image: 'https://picsum.photos/seed/aroma-diffuser/600/450',
    tags: ['Gift', 'Relaxing', 'Wood Mood'],
    description: 'A compact diffuser that adds a soft scent and warm texture to small rooms.',
    reviews: [
      { user: 'Dain', rating: 5, comment: 'The scent spreads gently.' },
      { user: 'Mark', rating: 5, comment: 'Nice design for the bedside table.' },
      { user: 'Sumin', rating: 5, comment: 'A good small gift option.' },
    ],
  },
  {
    id: 9,
    name: 'Daily Granola Pack',
    category: '식품',
    price: 8900,
    rating: 4.6,
    image: 'https://picsum.photos/seed/granola-pack/600/450',
    tags: ['Healthy Snack', 'Portable', 'Breakfast'],
    description: 'A crunchy granola pack with nuts and dried fruit for breakfast or light snacking.',
    reviews: [
      { user: 'Seoyeon', rating: 5, comment: 'Convenient to carry in my bag.' },
      { user: 'Nari', rating: 4, comment: 'Great with yogurt in the morning.' },
    ],
  },
  {
    id: 10,
    name: 'Single Origin Drip Coffee',
    category: '식품',
    price: 47000,
    rating: 4.7,
    image: 'https://picsum.photos/seed/drip-coffee/600/450',
    tags: ['Home Cafe', 'Drip Bag', 'Aromatic'],
    description: 'Easy drip coffee bags with a balanced aroma for quick home cafe moments.',
    reviews: [
      { user: 'Jieun', rating: 5, comment: 'The aroma is smooth and not too bitter.' },
      { user: 'Alex', rating: 4, comment: 'Very easy to brew at the office.' },
    ],
  },
  {
    id: 11,
    name: 'Compact Desk Lamp',
    category: '생활용품',
    price: 58000,
    rating: 4.5,
    image: 'https://picsum.photos/seed/desk-lamp/600/450',
    tags: ['LED', 'Dimmable', 'Workspace'],
    description: 'A compact LED lamp with brightness control for reading, studying, and late work.',
    reviews: [
      { user: 'Kevin', rating: 4, comment: 'The dimming steps are useful.' },
      { user: 'Yeri', rating: 5, comment: 'Small footprint, bright light.' },
    ],
  },
  {
    id: 12,
    name: 'Portable Bluetooth Speaker',
    category: '전자기기',
    price: 76000,
    rating: 4.8,
    image: 'https://picsum.photos/seed/bluetooth-speaker/600/450',
    tags: ['Portable', 'Water Resistant', 'Bass Boost'],
    description: 'A compact speaker with punchy sound for picnics, desk music, and weekend trips.',
    reviews: [
      { user: 'Robin', rating: 5, comment: 'Sound is fuller than expected.' },
      { user: 'Eun', rating: 4, comment: 'Easy to carry and quick to connect.' },
    ],
  },
]

const formatPrice = (price) => `KRW ${price.toLocaleString('ko-KR')}`

const initialState = {
  searchTerm: '',
  filters: {
    category: categories[0],
    priceRange: priceRanges[0],
  },
  sort: sortOptions[0].value,
  cartItems: [],
  selectedProduct: null,
  aiPreference: '',
  aiRecommendations: [],
  aiLoading: false,
  aiError: '',
  hasRequestedRecommendation: false,
}

function shoppingReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH_TERM':
      return {
        ...state,
        searchTerm: action.payload,
      }
    case 'SET_CATEGORY_FILTER':
      return {
        ...state,
        filters: {
          ...state.filters,
          category: action.payload,
        },
      }
    case 'SET_PRICE_FILTER':
      return {
        ...state,
        filters: {
          ...state.filters,
          priceRange: action.payload,
        },
      }
    case 'SET_SORT':
      return {
        ...state,
        sort: action.payload,
      }
    case 'SET_AI_PREFERENCE':
      return {
        ...state,
        aiPreference: action.payload,
      }
    case 'REQUEST_AI_RECOMMENDATIONS':
      return {
        ...state,
        aiLoading: true,
        aiError: '',
        hasRequestedRecommendation: true,
      }
    case 'SET_AI_RECOMMENDATIONS':
      return {
        ...state,
        aiLoading: false,
        aiError: '',
        aiRecommendations: action.payload,
        hasRequestedRecommendation: true,
      }
    case 'SET_AI_RECOMMENDATION_ERROR':
      return {
        ...state,
        aiLoading: false,
        aiError: action.payload,
        aiRecommendations: [],
        hasRequestedRecommendation: true,
      }
    case 'OPEN_PRODUCT_MODAL':
      return {
        ...state,
        selectedProduct: action.payload,
      }
    case 'CLOSE_PRODUCT_MODAL':
      return {
        ...state,
        selectedProduct: null,
      }
    case 'ADD_TO_CART': {
      const product = action.payload
      const existingItem = state.cartItems.find((item) => item.id === product.id)

      if (existingItem) {
        return {
          ...state,
          cartItems: state.cartItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        }
      }

      return {
        ...state,
        cartItems: [...state.cartItems, { ...product, quantity: 1 }],
      }
    }
    case 'INCREASE_CART_QUANTITY':
      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      }
    case 'DECREASE_CART_QUANTITY':
      return {
        ...state,
        cartItems: state.cartItems
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      }
    case 'REMOVE_CART_ITEM':
      return {
        ...state,
        cartItems: state.cartItems.filter((item) => item.id !== action.payload),
      }
    case 'CLEAR_CART':
      return {
        ...state,
        cartItems: [],
      }
    default:
      return state
  }
}

function extractResponseText(data) {
  if (typeof data.output_text === 'string') {
    return data.output_text
  }

  const textItem = data.output
    ?.flatMap((item) => item.content ?? [])
    .find((content) => content.type === 'output_text' && content.text)

  return textItem?.text ?? ''
}

async function requestOpenAiRecommendations(preference) {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY

  if (!apiKey) {
    throw new Error('VITE_OPENAI_API_KEY 환경변수가 설정되지 않았습니다.')
  }

  const productPayload = products.map((product) => ({
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    rating: product.rating,
    tags: product.tags,
    description: product.description,
    reviewCount: product.reviews.length,
  }))

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: import.meta.env.VITE_OPENAI_MODEL || 'gpt-4.1-mini',
      input: [
        {
          role: 'system',
          content:
            'You are a shopping recommendation engine. Recommend exactly 3 products from the provided product list. Only use product ids that exist in the list. Reflect the user preference and give concise reasons in Korean.',
        },
        {
          role: 'user',
          content: JSON.stringify({
            preference,
            products: productPayload,
          }),
        },
      ],
      text: {
        format: {
          type: 'json_schema',
          name: 'shopping_recommendations',
          strict: true,
          schema: {
            type: 'object',
            additionalProperties: false,
            required: ['recommendations'],
            properties: {
              recommendations: {
                type: 'array',
                minItems: 3,
                maxItems: 3,
                items: {
                  type: 'object',
                  additionalProperties: false,
                  required: ['id', 'reason'],
                  properties: {
                    id: { type: 'integer' },
                    reason: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`OpenAI API 요청 실패: ${response.status} ${errorText}`)
  }

  const data = await response.json()
  const responseText = extractResponseText(data)

  if (!responseText) {
    throw new Error('OpenAI 응답에서 추천 JSON을 찾을 수 없습니다.')
  }

  const parsed = JSON.parse(responseText)
  const recommendations = parsed.recommendations
    .map((recommendation) => {
      const product = products.find((item) => item.id === recommendation.id)

      return product
        ? {
            product,
            reason: recommendation.reason,
          }
        : null
    })
    .filter(Boolean)

  if (recommendations.length === 0) {
    throw new Error('추천 결과와 일치하는 상품을 찾을 수 없습니다.')
  }

  return recommendations.slice(0, 3)
}

function App() {
  const [state, dispatch] = useReducer(shoppingReducer, initialState)
  const {
    searchTerm,
    filters,
    sort,
    cartItems,
    selectedProduct,
    aiPreference,
    aiRecommendations,
    aiLoading,
    aiError,
    hasRequestedRecommendation,
  } = state
  const { category: selectedCategory, priceRange: selectedPriceRange } = filters

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product })
  }

  const increaseCartQuantity = (productId) => {
    dispatch({ type: 'INCREASE_CART_QUANTITY', payload: productId })
  }

  const decreaseCartQuantity = (productId) => {
    dispatch({ type: 'DECREASE_CART_QUANTITY', payload: productId })
  }

  const removeCartItem = (productId) => {
    dispatch({ type: 'REMOVE_CART_ITEM', payload: productId })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const requestAiRecommendations = async (event) => {
    event.preventDefault()

    if (!aiPreference.trim()) {
      dispatch({
        type: 'SET_AI_RECOMMENDATION_ERROR',
        payload: '추천 조건을 입력해주세요.',
      })
      return
    }

    dispatch({ type: 'REQUEST_AI_RECOMMENDATIONS' })

    try {
      const recommendations = await requestOpenAiRecommendations(aiPreference)

      dispatch({
        type: 'SET_AI_RECOMMENDATIONS',
        payload: recommendations,
      })
    } catch (error) {
      dispatch({
        type: 'SET_AI_RECOMMENDATION_ERROR',
        payload:
          error instanceof Error
            ? error.message
            : '추천 요청 중 알 수 없는 오류가 발생했습니다.',
      })
    }
  }

  const normalizedSearchTerm = searchTerm.trim().toLowerCase()
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === categories[0] || product.category === selectedCategory
    const matchesPrice =
      product.price >= selectedPriceRange.min &&
      product.price <= selectedPriceRange.max

    if (!matchesCategory || !matchesPrice) {
      return false
    }

    if (!normalizedSearchTerm) {
      return true
    }

    const searchableText = [
      product.name,
      product.description,
      ...product.tags,
    ]
      .join(' ')
      .toLowerCase()

    return searchableText.includes(normalizedSearchTerm)
  })
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sort) {
      case 'priceLow':
        return a.price - b.price
      case 'priceHigh':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'reviews':
        return b.reviews.length - a.reviews.length
      case 'recommended':
      default:
        return a.id - b.id
    }
  })
  const totalCartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  )
  const totalCartPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  return (
    <main className="shopping-app">
      <header className="site-header">
        <a className="brand" href="/" aria-label="PickAI home">
          <span className="brand-mark">P</span>
          <span>PickAI</span>
        </a>
        <nav className="header-nav" aria-label="Main menu">
          <a href="#categories">Categories</a>
          <a href="#products">Recommendations</a>
          <a href="#deals">Deals</a>
        </nav>
        <button className="cart-button" type="button" aria-label="Cart">
          Cart ({totalCartCount})
        </button>
      </header>

      <section className="search-section" aria-labelledby="search-title">
        <div className="search-copy">
          <p className="eyebrow">AI shopping recommendation</p>
          <h1 id="search-title">Find products matched to your taste</h1>
          <p className="search-description">
            Search by name, description, or tag and combine filters instantly.
          </p>
        </div>
        <form className="search-box" onSubmit={(event) => event.preventDefault()}>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) =>
              dispatch({
                type: 'SET_SEARCH_TERM',
                payload: event.target.value,
              })
            }
            placeholder="Try: backpack, wireless, gift, home workout"
            aria-label="Product search keyword"
          />
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="ai-recommend-section" aria-labelledby="ai-recommend-title">
        <div className="ai-recommend-copy">
          <p className="eyebrow">AI recommendation system</p>
          <h2 id="ai-recommend-title">Tell us what you want</h2>
          <p>
            Enter a shopping preference such as "가성비 좋은 노트북" or "선물용 생활용품".
          </p>
        </div>
        <form className="ai-recommend-form" onSubmit={requestAiRecommendations}>
          <input
            type="text"
            value={aiPreference}
            onChange={(event) =>
              dispatch({
                type: 'SET_AI_PREFERENCE',
                payload: event.target.value,
              })
            }
            placeholder="예: 가성비 좋은 노트북, 선물용 생활용품"
            aria-label="User shopping preference"
          />
          <button type="submit" disabled={aiLoading}>
            {aiLoading ? '추천 중...' : '추천 받기'}
          </button>
        </form>

        <div className="ai-result-area" aria-live="polite">
          {aiLoading ? (
            <div className="ai-reason-panel">
              <strong>추천을 생성하는 중입니다</strong>
              <p>현재 상품 목록과 사용자 선호 조건을 GPT에 전달하고 있습니다.</p>
            </div>
          ) : aiError ? (
            <div className="ai-reason-panel error-panel">
              <strong>추천 요청 실패</strong>
              <p>{aiError}</p>
            </div>
          ) : aiRecommendations.length > 0 ? (
            aiRecommendations.map(({ product, reason }) => (
              <article className="ai-result-card" key={product.id}>
                <img src={product.image} alt={product.name} />
                <div>
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <strong>{formatPrice(product.price)}</strong>
                  <p className="recommend-reason">{reason}</p>
                </div>
              </article>
            ))
          ) : (
            <div className="ai-reason-panel">
              <strong>추천 이유 표시 영역</strong>
              <p>
                {hasRequestedRecommendation
                  ? '입력한 조건과 맞는 추천 결과가 없습니다. 다른 선호 문장을 입력해보세요.'
                  : '선호를 입력하면 상품 특성, 태그, 평점을 바탕으로 추천 이유가 표시됩니다.'}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="filter-group" id="categories" aria-label="Categories">
        {categories.map((category) => (
          <button
            className={category === selectedCategory ? 'category-chip active' : 'category-chip'}
            type="button"
            key={category}
            onClick={() =>
              dispatch({ type: 'SET_CATEGORY_FILTER', payload: category })
            }
          >
            {category}
          </button>
        ))}
      </section>

      <section className="filter-group price-filter" aria-label="Price ranges">
        {priceRanges.map((range) => (
          <button
            className={range.label === selectedPriceRange.label ? 'category-chip active' : 'category-chip'}
            type="button"
            key={range.label}
            onClick={() =>
              dispatch({ type: 'SET_PRICE_FILTER', payload: range })
            }
          >
            {range.label}
          </button>
        ))}
      </section>

      <section className="product-section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Recommended for you</p>
            <h2>Sample Product Data</h2>
            <p className="result-count">
              {selectedCategory} / {selectedPriceRange.label} / {filteredProducts.length} of {products.length} products
            </p>
          </div>
          <label className="sort-control">
            <span>Sort</span>
            <select
              value={sort}
              onChange={(event) =>
                dispatch({ type: 'SET_SORT', payload: event.target.value })
              }
              aria-label="Sort products"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {sortedProducts.length > 0 ? (
          <div className="product-grid">
            {sortedProducts.map((product) => (
              <article
                className="product-card"
                key={product.id}
                role="button"
                tabIndex="0"
                onClick={() =>
                  dispatch({ type: 'OPEN_PRODUCT_MODAL', payload: product })
                }
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    dispatch({
                      type: 'OPEN_PRODUCT_MODAL',
                      payload: product,
                    })
                  }
                }}
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span>{product.tags[0]}</span>
                </div>
                <div className="product-info">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="tag-list" aria-label={`${product.name} tags`}>
                    {product.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="product-meta">
                    <strong>{formatPrice(product.price)}</strong>
                    <span>Rating {product.rating}</span>
                  </div>
                  <button
                    className="card-cart-button"
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      addToCart(product)
                    }}
                    onKeyDown={(event) => event.stopPropagation()}
                  >
                    Add to cart
                  </button>
                  <div className="review-preview">
                    <strong>Review</strong>
                    <p>{product.reviews[0].comment}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>Try another search keyword, category, or price range.</p>
          </div>
        )}
      </section>

      <section className="cart-section" aria-labelledby="cart-title">
        <div className="cart-heading">
          <div>
            <p className="eyebrow">Shopping cart</p>
            <h2 id="cart-title">Cart Items</h2>
          </div>
          <div className="cart-summary">
            <span>{totalCartCount} items</span>
            <strong>{formatPrice(totalCartPrice)}</strong>
            {cartItems.length > 0 && (
              <button className="clear-cart-button" type="button" onClick={clearCart}>
                Clear cart
              </button>
            )}
          </div>
        </div>

        {cartItems.length > 0 ? (
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li className="cart-item" key={item.id}>
                <img src={item.image} alt="" />
                <div>
                  <strong>{item.name}</strong>
                  <span>
                    {formatPrice(item.price)} x {item.quantity}
                  </span>
                </div>
                <div className="quantity-control" aria-label={`${item.name} quantity`}>
                  <button
                    type="button"
                    aria-label={`Decrease ${item.name} quantity`}
                    onClick={() => decreaseCartQuantity(item.id)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${item.name} quantity`}
                    onClick={() => increaseCartQuantity(item.id)}
                  >
                    +
                  </button>
                </div>
                <p>{formatPrice(item.price * item.quantity)}</p>
                <button
                  className="remove-cart-button"
                  type="button"
                  onClick={() => removeCartItem(item.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="cart-empty">Your cart is empty.</div>
        )}
      </section>

      {selectedProduct && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => dispatch({ type: 'CLOSE_PRODUCT_MODAL' })}
        >
          <section
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              aria-label="Close product detail"
              onClick={() => dispatch({ type: 'CLOSE_PRODUCT_MODAL' })}
            >
              Close
            </button>
            <div className="modal-image">
              <img src={selectedProduct.image} alt={selectedProduct.name} />
            </div>
            <div className="modal-content">
              <p className="product-category">{selectedProduct.category}</p>
              <h2 id="product-modal-title">{selectedProduct.name}</h2>
              <div className="modal-meta">
                <strong>{formatPrice(selectedProduct.price)}</strong>
                <span>Rating {selectedProduct.rating}</span>
              </div>
              <p className="modal-description">{selectedProduct.description}</p>
              <div className="tag-list modal-tags" aria-label={`${selectedProduct.name} tags`}>
                {selectedProduct.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="modal-reviews">
                <h3>Reviews</h3>
                <ul>
                  {selectedProduct.reviews.map((review) => (
                    <li key={`${review.user}-${review.comment}`}>
                      <strong>{review.user}</strong>
                      <span>Rating {review.rating}</span>
                      <p>{review.comment}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                className="add-cart-button"
                type="button"
                onClick={() => addToCart(selectedProduct)}
              >
                Add to cart
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
