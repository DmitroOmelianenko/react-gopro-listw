import { goproDataList } from "../../data/goproData";
import { GoproItem } from "../GoproItem/GoproItem";

export const GoproList = () => {
    return (
        <ul>
            {goproDataList.map((goproItem, index) => (
                <GoproItem key={index} info={goproItem} test="Test" />
            ))}
        </ul>
    );
};
