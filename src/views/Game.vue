<template>
    <h1>{{message}}</h1>
    <!-- <img src="../assets/cards/9H.png" alt=""> -->
    <section class="table" v-if="!guessing">
        <div v-for="(item, index) in selectedimg" class="card" :style="{width: cardStyles.width, height: cardStyles.height}">
            <div class="card__inner" :style="{transform: orientation}">
                <img class="card__inner--front" :src="item">
                <img src="../assets/cards/red_back.png" class="card__inner--back" alt="">
            </div>
        </div>
    </section>
    <section class="guesser" v-else>
        <h1>The guess is here!</h1>
        <img :src="item" alt="">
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

<script>
// Vite has no require(): eagerly import every card image as a URL, keyed by path.
const cardImages = import.meta.glob('../assets/cards/[0-9]*[CDHS].png', { eager: true, import: 'default' });
const cardUrl = (name) => cardImages[`../assets/cards/${name}.png`];

export default {
    name: "Game",
    data(){
        return{
            suite:["D", "C", "H", "S"],
            message: "Remember your cards!",
            source: cardUrl("1C"),
            selectedimg:[],
            cardStyles:{width: "125px", height: "192px"}, //cardStyles:{width: "150px", height: "230px"}
            seconds: 10,
            orientation: "rotateY(0deg)",
            cardsLeft: 5,
            guessing: false,
   
        }
    },
    computed: {
        timerSeconds(){
            return `paneltimer ${this.$store.state.seconds}s linear`
        }
    },
    methods:{
        startTimer(left){
            setTimeout(function(){
                this.seconds = left;

                if(this.seconds > 0){
                    this.startTimer(this.seconds-1);
                }else{
                    this.orientation = "rotateY(180deg)";
                    this.message = "Click to Begin Guessing";

                }
            }.bind(this), 1000);
        },
        getCard(index, amount){
            if(index < amount){
                let picknum = Math.floor(Math.random()*13) + 1;
                let picksuite = Math.floor(Math.random()*4);
                // while (picknum == previousNum && picksuite == previousSuite){
                //     picknum = Math.floor(Math.random()*13) + 1;
                // }
                // previousNum = picknum;
                // previousSuite = picksuite;
                this.selectedimg.push(cardUrl(`${picknum}${this.suite[picksuite]}`));
                this.getCard(index+1, amount);
            }
        },
        startGuessing(){
            this.seconds = -1;
            this.guessing = true;
        }
    },
    async mounted(){
        console.log("CREATE")
        let amount = this.$store.state.cardAmount;
        let previousNum = 0;
        let previousSuite = -1;
        this.getCard(0, amount);
        // for(let i = 0; i < amount; i++){
        //     let picknum = Math.floor(Math.random()*13) + 1;
        //     let picksuite = Math.floor(Math.random()*4);
        //     while (picknum == previousNum && picksuite == previousSuite){
        //         picknum = Math.floor(Math.random()*13) + 1;
        //     }
        //     previousNum = picknum;
        //     previousSuite = picksuite;
        //     this.selectedimg.push(cardUrl(`${picknum}${this.suite[picksuite]}`))
        // }
        
        this.seconds = this.$store.state.seconds;
        this.cardsLeft = this.$store.state.cardAmount;
        // this.timerWidth = "0";

        await this.startTimer(this.seconds-1);
        console.log("TIMER STOPPED!!");
        
    },
    unmounted(){
        this.$store.commit("setCardAmount", 5);
        this.$store.commit("setSeconds", 10);

    },
    created(){
        this.seconds = this.$store.state.seconds;
        
    },
    // beforeMount(){
    //     document.getElementsByClassName("panel__timer").style.animation = `paneltimer ${this.$store.state.seconds}s linear`;
    // }
}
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
