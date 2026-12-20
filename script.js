import { calculateTax } from './taxCalculator.js';

$(document).ready(function () {
    $("#range-s").val(0)
    $('#valBox').val(0)
    $("#range-s").on('input', function (event) {
        event.preventDefault()
        $("#valBox").val(event.target.value)

    });
    $("#valBox").on('input', function () {
        $("#range-s").val($("#valBox").val())
    })
    $(".calculate").click(function () {
        var taxable_income = Number($("#valBox").val());

        // Guard against empty, negative or non numeric values to avoid NaN results
        if (!taxable_income || taxable_income <= 0) {
            $(".tax-table").css("display", "none")
            $("#tax-perc").text("0");
            $("#final-amount").text("0");
            return;
        }

        $(".tax-table").css("display", "block")
        var tax = calculateTax(taxable_income);

        $("#tax-perc").text((tax * 100 / taxable_income).toFixed(2));
        $("#final-amount").text(tax.toLocaleString("en-US"));
        $("#cal-value").text(taxable_income.toLocaleString("en-US"));
        $("#tax-due").text(tax.toLocaleString("en-US"));
    })
});
