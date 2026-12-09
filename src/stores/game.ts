import { ref } from 'vue'
import { defineStore } from 'pinia'

/** Game settings chosen on the config screen and read by the game board. */
export const useGameStore = defineStore('game', () => {
  const cardAmount = ref(5)
  const seconds = ref(10)
  const language = ref(0)

  function setCardAmount(num: number) {
    cardAmount.value = num
  }

  function setSeconds(time: number) {
    seconds.value = time
  }

  return { cardAmount, seconds, language, setCardAmount, setSeconds }
})
