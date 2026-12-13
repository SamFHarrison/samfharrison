import Link from "next/link";

const routes = {
  Home: "/aoc",
  SecretEntrance: "/secret-entrance",
  GiftShop: "/gift-shop",
  Lobby: "/lobby",
};

export default function AdventOfCode() {
  return (
    <>
      <h1>Advent of Code</h1>
      <p className="secondary-text">Living artifact</p>

      <hr />

      <p>I like tinkering with AoC when I have time.</p>

      <h2>2025</h2>
      <ol>
        <li>
          <Link href={routes.Home + routes.SecretEntrance}>
            Day 1: Secret Entrance
          </Link>
        </li>

        <li>
          <Link href={routes.Home + routes.GiftShop}>
            Day 2: Gift Shop
          </Link>
        </li>

        <li>
          <Link href={routes.Home + routes.Lobby}>Day 3: Lobby</Link>
        </li>
      </ol>
    </>
  );
}
