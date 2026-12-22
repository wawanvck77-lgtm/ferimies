function normalizeCountryCode(code) {
    const digits = String(code || "593").replace(/\D/g, "") || "593";
    return "+" + digits;
}

function getPhonePrefix() {
    const cc = normalizeCountryCode(COUNTRY_CODE);
    const mask = String(MASK_FORMAT || "").trim();
    return mask.startsWith(cc) ? mask + " " : cc + " ";
}

function bindPhoneMask() {
    const $phone = $("#phone_number");
    if (!$phone.length) return;

    $phone.off("input focus paste keydown");

    const applyDigits = (raw) => {
        const prefix = getPhonePrefix();
        const ccDigits = normalizeCountryCode(COUNTRY_CODE).replace("+", "");
        let digits = String(raw || "").replace(/\D/g, "");
        if (digits.startsWith(ccDigits)) digits = digits.slice(ccDigits.length);
        digits = digits.replace(/^0+/, "");
        $phone.val(prefix + digits);
    };

    $phone.on("focus", function() {
        const prefix = getPhonePrefix();
        const val = $(this).val().trim();
        if (!val || val === "+") $(this).val(prefix);
    });

    $phone.on("input", function() {
        applyDigits($(this).val());
    });

    $phone.on("paste", function(e) {
        e.preventDefault();
        const cd = (e.originalEvent || e).clipboardData || window.clipboardData;
        applyDigits(cd ? cd.getData("text") : "");
    });

    $phone.on("keydown", function(e) {
        const prefix = getPhonePrefix();
        const start = this.selectionStart ?? 0;
        if (e.which === 8 && start <= prefix.length && $(this).val().length <= prefix.length) {
            e.preventDefault();
        }
    });
}
