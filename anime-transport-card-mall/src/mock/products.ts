import { Product } from '../types/index'

export const products: Product[] = [
  {
    id: 'p1',
    name: '樱粉·地铁卡',
    price: 69,
    stock: 100,
    image: '/images/p1.svg',
    description: '粉色渐变与樱花点缀，轻甜可爱。',
    category: '动漫',
    limited: true,
    sold: 520,
    addedAt: Date.now() - 1000 * 60 * 60 * 24 * 10
  },
  {
    id: 'p2',
    name: '星海·公交卡',
    price: 79,
    stock: 80,
    image: '/images/p2.svg',
    description: '深紫与星光交织，神秘浪漫。',
    category: '游戏',
    sold: 430,
    addedAt: Date.now() - 1000 * 60 * 60 * 24 * 20
  },
  {
    id: 'p3',
    name: '蓝翼·地铁卡',
    price: 59,
    stock: 120,
    image: '/images/p3.svg',
    description: '天蓝渐变，通透清爽。',
    category: 'IP',
    sold: 610,
    addedAt: Date.now() - 1000 * 60 * 60 * 24 * 5
  }
]