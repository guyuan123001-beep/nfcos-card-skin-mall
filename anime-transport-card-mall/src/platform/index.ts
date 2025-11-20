export type Platform = 'h5' | 'wechat' | 'alipay'
export const platform: Platform = (import.meta.env.VITE_PLATFORM as Platform) || 'h5'

export const features = {
  paymentSupportsRedirect: platform === 'h5'
}