// export default async function Contact() {
//     await new Promise((resolve) => {
//         setTimeout(resolve,2000);
//     })
//     return (<h1>Contact Us Page</h1>);
// }

export default function Contact(){
    throw new Error("Errorr");
    return(
        <h1>Contact Us Page</h1>
    )
}