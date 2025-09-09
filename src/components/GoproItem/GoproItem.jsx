// export const GoproItem = (data) => {
//     console.log(data);
//    return <li>
//         <h3>{data.info.title}</h3>
//         <p>{data.info.price}</p>
//         <img src={data.info.img} alt={data.info.title} />
//     </li>
// }

//Деструкуризуємо data в props
export const GoproItem = ({info, test}) => {
    console.log(info);
    const {title, price, photo} = info;
   return <li>
        <h3>{title}</h3>
        <p>{price}</p>
        <img src={img} alt={title} />
    </li>
}