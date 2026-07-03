import "./ConcernChips.css";

function ConcernChips() {

    const concerns=[
        "Acne",
        "Pigmentation",
        "Dry Skin",
        "Oily Skin",
        "Sensitive Skin"
    ];

    return(

        <div className="chips">

            {
                concerns.map((item)=>(
                    <button key={item}>
                        {item}
                    </button>
                ))
            }

        </div>

    )

}

export default ConcernChips;