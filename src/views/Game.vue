<template>
    <h1>{{message}}</h1>
    <!-- <img src="../assets/cards/9H.png" alt=""> -->
    <section class="table" v-if="!guessing">
        <div v-for="(item, index) in selectedimg" :key="index" class="card" :style="{width: cardStyles.width, height: cardStyles.height}">
            <div class="card__inner" :style="{transform: orientation}">
                <img class="card__inner--front" :src="item">
                <img src="../assets/cards/red_back.png" class="card__inner--back" alt="">
            </div>
        </div>
    </section>
    <section class="guesser" v-else>
        <h1>The guess is here!</h1>
    </section>
        <!-- <img v-for="(item, index) in selectedimg" :src="item"> -->
    <div style="height:100px; width:100%"></div>
    <div class="panel">
        <transition name="panelmove">
            <div class="" ></div>
        </transition>
        
        <h2 v-if="seconds > 0">You have {{seconds}} seconds left to remember your cards!</h2>
        <h2 v-else-if="seconds==0" v-on:click="startGuessing">Click to Start Guessing</h2>
        <h2 v-else>{{cardsLeft}} Cards left to guess</h2>
    </div>

</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useGameStore } from '@/stores/game'

// Eagerly import every numbered card image (1C.png ... 13S.png) as a URL, keyed by path.
const cardImages = import.meta.glob<string>('../assets/cards/[0-9]*[CDHS].png', {
    eager: true,
    import: 'default',
})
const cardUrl = (name: string): string => cardImages[`../assets/cards/${name}.png`]!

const store = useGameStore()

const suite = ['D', 'C', 'H', 'S'] as const
const message = ref('Remember your cards!')
const selectedimg = ref<string[]>([])
const cardStyles = { width: '125px', height: '192px' } //cardStyles:{width: "150px", height: "230px"}
const seconds = ref(store.seconds)
const orientation = ref('rotateY(0deg)')
const cardsLeft = ref(5)
const guessing = ref(false)

let timer: ReturnType<typeof setTimeout> | undefined

function startTimer(left: number) {
    timer = setTimeout(() => {
        seconds.value = left

        if (seconds.value > 0) {
            startTimer(seconds.value - 1)
        } else {
            orientation.value = 'rotateY(180deg)'
            message.value = 'Click to Begin Guessing'
        }
    }, 1000)
}

function getCard(index: number, amount: number) {
    if (index < amount) {
        const picknum = Math.floor(Math.random() * 13) + 1
        const picksuite = Math.floor(Math.random() * 4)
        selectedimg.value.push(cardUrl(`${picknum}${suite[picksuite]}`))
        getCard(index + 1, amount)
    }
}

function startGuessing() {
    seconds.value = -1
    guessing.value = true
}

onMounted(() => {
    getCard(0, store.cardAmount)
    seconds.value = store.seconds
    cardsLeft.value = store.cardAmount
    startTimer(seconds.value - 1)
})

onUnmounted(() => {
    clearTimeout(timer)
    store.setCardAmount(5)
    store.setSeconds(10)
})
</script>

<style lang="scss" scoped>
    @use "../assets/styles.scss" as *;   
    h1{
        font-size: 3rem;
    }

    .table{
        display: flex;
        justify-content: center;
        flex-direction: row;
        width: 90%;
        margin: auto;
        background-color: blue;
        flex-wrap: wrap;
        margin-top: 20px;
        
    }

    img{
        display: block;
        width: 100%;
        position: absolute;
        backface-visibility: hidden;
        
    }

    .card{
        // width: 150px; //125
        // height: 230px;  //192
        position: relative;
        background-color: red;
        perspective: 500px;
        margin: 5px 10px;

        &__inner{
            width: 100%;
            height: 100%;
            transform-style: preserve-3d;
            // position: absolute;
            transition: all .5s;
            position: relative;

            &--front{
                
            }

            &--back{
                transform: rotateY(180deg);
            }
        }
        // &:hover &__inner{

        //     transform: rotateY(180deg);
        // }
    }
    @keyframes paneltimer {
        0%{
            width: 100%;
        }
        100%{
            width: 0;
        }
    }
    
    .panel{
        height: 100px;
        box-shadow: 0px 0px 4px 1px rgb(189, 189, 189);
        position: fixed;
        bottom: 0;
        background-color: white;
        left: 0;
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;

        &__timer{
            position: absolute;
            z-index: -1;
            background-color: $primary-colour;
            height: 100%;
            top: 0;
            left: 0;
            width: 100%;
            animation-name: paneltimer;
            animation-duration: 10s;
            animation-timing-function: linear;
       
        }
    }

    

    // .timer-enter-from{
    //     width: 100%;
    // }

    // .timer-enter-to{
    //     width: 0;
    // }

    // .timer-enter-active{
    //     transition: width;
    //     transition-timing-function: linear;

    // }



    h2{
        // position: absolute;
        // top: 50%;
        // left: 50%;
        // transform: translate(-50%, -50%);
    }

    .panelmove-enter-from{
        width: 100%;
    }
    .panelmove-leave-to{
        width: 0%;
    }

</style>
