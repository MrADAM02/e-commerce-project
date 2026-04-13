import { ref, computed } from 'vue'

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  variant: string
  quantity: number
}

export interface ShippingInfo {
  email: string
  fullName: string
  streetAddress: string
  city: string
  zipCode: string
}

export interface PaymentInfo {
  cardNumber: string
  expiryDate: string
  cvc: string
}

export type ShippingMethod = 'standard' | 'priority'

export interface CheckoutState {
  cart: CartItem[]
  shipping: ShippingInfo
  payment: PaymentInfo
  shippingMethod: ShippingMethod
  isLoading: boolean
  isSuccess: boolean
  error: string | null
}

export const useCheckout = () => {
  const state = ref<CheckoutState>({
    cart: [
      {
        id: '1',
        name: 'Linear Brass Lever',
        price: 345.00,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1q88K7RT9mqBrZQLphOs4rF6OoFF71B4PD2vd3jq2pBBqk96J9JnBfOX_W8pWuHRw5MQ_PvXDGwC1txFb6UUef-bqNj83VnSujCeKKAg-1nUmbICQNQuNGkcKoj3DJTofLeulB9o2c0aRsLylIYaoTOi_V0oqNSGc_6nlq-aaQe2t9X4eFNYxk3gdxMowerXyJyA_v_jyhW9TLlImGdi4VpS_ZCWmbqg1NOxcx8hAcLIh_d3GSDMlFAs6KfUXWtoFsE15Btj_osg',
        variant: 'Finish: Satin Brass',
        quantity: 1
      },
      {
        id: '2',
        name: 'The Helvetia Lounge',
        price: 1850.00,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAhI6OiWHd1hFRCd4XDemKjlJ5hueQwvkiTa4QEOgMJIZrvCAOw0k7nN5xxkD4mVoO1OkeEjZTKSd3qbUEvAZ2lRzVcBNcN7uXJWv3mQL1G9Jeg29a3C_Gk9Zabchk6nvTV7Q9QtlewkS0eLSK-bkyLHSKDiI683yUJmSt14fmC_MPBsiC2I2Vrf2GnJDd0E5lhgbWv1bxxglWsKiubSFWzhnB6kHHKdQXszG5fz7am4FrdTAHgKluRNi4Em4s8N-Gxxdjcg0MtOc',
        variant: 'Material: White Ash / Wool',
        quantity: 1
      }
    ],
    shipping: {
      email: '',
      fullName: '',
      streetAddress: '',
      city: '',
      zipCode: ''
    },
    payment: {
      cardNumber: '',
      expiryDate: '',
      cvc: ''
    },
    shippingMethod: 'standard',
    isLoading: false,
    isSuccess: false,
    error: null
  })

  const shippingCosts = {
    standard: 25.00,
    priority: 85.00
  }

  const taxRate = 0.085 // 8.5%

  const getSubtotal = computed(() => {
    return state.value.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  })

  const getShippingCost = computed(() => {
    return shippingCosts[state.value.shippingMethod]
  })

  const getTax = computed(() => {
    return getSubtotal.value * taxRate
  })

  const getTotal = computed(() => {
    return getSubtotal.value + getShippingCost.value + getTax.value
  })

  const updateShipping = (data: Partial<ShippingInfo>) => {
    state.value.shipping = { ...state.value.shipping, ...data }
  }

  const updatePayment = (data: Partial<PaymentInfo>) => {
    state.value.payment = { ...state.value.payment, ...data }
  }

  const setShippingMethod = (method: ShippingMethod) => {
    state.value.shippingMethod = method
  }

  const setLoading = (loading: boolean) => {
    state.value.isLoading = loading
  }

  const setSuccess = (success: boolean) => {
    state.value.isSuccess = success
  }

  const setError = (error: string | null) => {
    state.value.error = error
  }

  const clearError = () => {
    state.value.error = null
  }

  const addItem = (item: CartItem) => {
    const existingItem = state.value.cart.find(i => i.id === item.id)
    if (existingItem) {
      existingItem.quantity += item.quantity
    } else {
      state.value.cart.push(item)
    }
  }

  const removeItem = (itemId: string) => {
    state.value.cart = state.value.cart.filter(i => i.id !== itemId)
  }

  const resetCheckout = () => {
    state.value.shipping = {
      email: '',
      fullName: '',
      streetAddress: '',
      city: '',
      zipCode: ''
    }
    state.value.payment = {
      cardNumber: '',
      expiryDate: '',
      cvc: ''
    }
    state.value.shippingMethod = 'standard'
    state.value.isLoading = false
    state.value.isSuccess = false
    state.value.error = null
  }

  const processPayment = async () => {
    setLoading(true)
    clearError()

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Validate all required fields
      if (!state.value.shipping.email || !state.value.shipping.fullName
        || !state.value.shipping.streetAddress || !state.value.shipping.city
        || !state.value.shipping.zipCode) {
        throw new Error('Please fill in all shipping details')
      }

      if (!state.value.payment.cardNumber || !state.value.payment.expiryDate
        || !state.value.payment.cvc) {
        throw new Error('Please fill in all payment details')
      }

      // Simulate successful payment
      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed. Please try again.')
      setSuccess(false)
    } finally {
      setLoading(false)
    }
  }

  return {
    state,
    getSubtotal,
    getShippingCost,
    getTax,
    getTotal,
    updateShipping,
    updatePayment,
    setShippingMethod,
    setLoading,
    setSuccess,
    setError,
    clearError,
    addItem,
    removeItem,
    resetCheckout,
    processPayment
  }
}
