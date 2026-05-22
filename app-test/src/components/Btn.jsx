
export default function FilterBtn({ btnTitle, fn, active }) {
    return (

        <button className={`${active ? "active-btn" : ""} btnFilter`}
            onClick={fn}
        >
            {btnTitle}
        </button>
    )
}
