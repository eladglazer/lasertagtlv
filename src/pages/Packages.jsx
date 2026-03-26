import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import Birthdays from "./packages/Birthdays";
import TeamBuilding from "./packages/TeamBuilding";
import Games from "./packages/Games";
import School from "./packages/School";
import Bachelor from "./packages/Bachelor";
import PackagesHub from "./packages/PackagesHub";

export default function Packages() {
    const { packageId } = useParams();

    if (packageId === "birthdays") return <Birthdays />;
    if (packageId === "team-building") return <TeamBuilding />;
    if (packageId === "games") return <Games />;
    if (packageId === "school") return <School />;
    if (packageId === "bachelor") return <Bachelor />;
    return <PackagesHub />;
}