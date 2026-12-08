<template>
    <main>
        <label for="">Number of Cards</label>
        <section class="cardamount">
            <button v-for="(item, index) in cardAmount" :key="item.amount" :class="[item.selected ? 'selected' : 'unselected']" v-on:click="selectAmount(index)">{{item.amount}} Cards</button>
        </section>
        <div style="height: 50px"></div>
        
        <label for="" class="time-label">Time Given</label>
        <section class="timeoption">
            <button v-for="(item, index) in timings" :key="item.seconds" :class="[item.selected ? 'selected' : 'unselected']" v-on:click="selectTime(index)">{{item.seconds}} Seconds</button>
        </section>
        <button class="startbutton" v-on:click="startGame">Start Game!</button>
    </main>

</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/game'

const store = useGameStore()
const router = useRouter()

const cardAmount = ref([
    { amount: 5, selected: true },
    { amount: 8, selected: false },
    { amount: 10, selected: false },
    { amount: 13, selected: false },
    { amount: 15, selected: false },
    { amount: 20, selected: false },
])
const timings = ref([
    { seconds: 5, selected: false },
    { seconds: 10, selected: true },
    { seconds: 15, selected: false },
    { seconds: 20, selected: false },
    { seconds: 25, selected: false },
])

function selectTime(index: number) {
    timings.value.forEach((timing, i) => {
        timing.selected = i === index
        if (i === index) store.setSeconds(timing.seconds)
    })
}

function selectAmount(index: number) {
    cardAmount.value.forEach((option, i) => {
        option.selected = i === index
        if (i === index) store.setCardAmount(option.amount)
    })
}

function startGame() {
    void router.push('/gameboard')
}
</script>
<style lang="scss" scoped>
	@use "../assets/styles.scss" as *;

    @mixin button-options{
        flex: 1;
        padding: 10px 0px;
        margin: 0px 5px;
        font-size: 1.5rem;
        background: none;

    }

    main{
        // background-color: beige;
        width: 75%;
        height: fit-content;
    

        & > section{
            display: flex;
            flex-direction: row;
            justify-content: space-evenly;
            margin: auto;

            & > button{
                @include button-options;
            }
        }
    }
    
    label{
        font-size: 2rem;
        margin: auto;
    }



    .selected{
        border: solid 2px $primary-colour;
        color: $primary-colour;
    }
    .unselected{
        border: solid 2px $vue-black;
        color: $black;
    }

    .timeoption{
        flex-wrap: wrap;
    }
    .cardamount{
        flex-wrap: wrap;
    }

    .startbutton{
        font-size: 1.5rem;
        color: white;
        background-color: $primary-colour;

        padding: 10px 10px;
        margin-top: 40px;

        &:hover{
            background-color: $primary-hover;
        }
    }
</style>