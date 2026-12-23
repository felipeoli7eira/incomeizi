import { defineStore } from 'pinia'
import { getData, setData } from 'nuxt-storage/local-storage'
import { DISPLAY_BALANCE_STATE_PREFERENCE_LS_KEY, DISPLAY_ITEM_VALUES_PREFERENCE_LS_KEY } from '~/constants/keys'

export const useDisplayPreferencesStore = defineStore('displayPreferences', () => {
  const storedBalance = import.meta.client ? getData(DISPLAY_BALANCE_STATE_PREFERENCE_LS_KEY) : null
  const storedItemValues = import.meta.client ? getData(DISPLAY_ITEM_VALUES_PREFERENCE_LS_KEY) : null
  const showBalance = ref(typeof storedBalance === 'boolean' ? storedBalance : false)
  const showItemValues = ref(typeof storedItemValues === 'boolean' ? storedItemValues : true)

  watch(showBalance, value => setData(DISPLAY_BALANCE_STATE_PREFERENCE_LS_KEY, value, 365, 'd'))
  watch(showItemValues, value => setData(DISPLAY_ITEM_VALUES_PREFERENCE_LS_KEY, value, 365, 'd'))

  return { showBalance, showItemValues }
})
