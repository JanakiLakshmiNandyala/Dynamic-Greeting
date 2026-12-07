// import React, { Component } from 'react'

// export default class StateEx extends Component {
//     constructor(props) {
//         super(props);
//         this.state={
//             count:0,
//         };
//     }
//     hanldeIncrement=() => {
//         this.setState({count:this.state.count +1});

//     };
//     hanldeDecrement=() => {
//         if(this.state.count>0){
//         this.setState({count:this.state.count-1})
//         }
//     };
//     handleReset=() => {
//         this.setState({count:0})
//     }
//   render() {
//     return (
//       <div>
//         <h1>Count:{this.state.count}</h1>
//         <button onClick={this.hanldeIncrement}>Increment

//         </button>
//         <button onClick={this.hanldeDecrement}>Decrement

//         </button>
//         <button onClick={this.handleReset}>
//             Reset
//         </button>
//       </div>
//     );
//   }
// }




// ///variable--->storing data in variable instead of using state
// import React, { Component } from 'react'

// export default class StateEx extends Component {
//     myState={
//         count:0
//     };
//     handleIncrement=()=>{
//         this.myState.count=this.myState.count+1;
//         console.log("Count = ",this.myState.count);
        
//     }
//   render() {
//     return (
//       <div>
//         <h1>count:{this.myState.count}</h1>
//         <button onClick={this.handleIncrement}>Increment

//         </button>
//       </div>
//     );
//   }
// }



// //functional Compoent doesnt /support State
// import React from 'react'

// function StateEx() {
//     let state={
//         count:0,
//     };
//     let handleIncrement=() =>{
//         state.count=state.count+1;
//         console.log(state.count);
        
//     };
//   return (
//     <div>
//         <h1>Count:{state.count}</h1>
//         <button onClick={handleIncrement}>Increment</button>
      
//     </div>
//   );
// }

// export default StateEx
