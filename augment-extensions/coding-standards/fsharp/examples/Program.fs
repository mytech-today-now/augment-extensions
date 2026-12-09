module FSharpStandardsExamples

open System
open System.Globalization
open System.IO
open System.Threading
open System.Threading.Tasks

type Quantity = private Quantity of int

module Quantity =
    let create value =
        if value > 0 then Ok (Quantity value)
        else Error "Quantity must be greater than zero."

    let value (Quantity quantity) = quantity

type OrderState =
    | Draft
    | Submitted
    | Cancelled

type LineItem = {
    Sku: string
    Quantity: Quantity
}

type Order = {
    State: OrderState
    Items: LineItem list
}

let parseQuantity (input: string) : Result<Quantity, string> =
    match Int32.TryParse(input, NumberStyles.None, CultureInfo.InvariantCulture) with
    | true, quantity -> Quantity.create quantity
    | false, _ -> Error "Quantity must be a whole number."

let describeState state =
    match state with
    | Draft -> "draft"
    | Submitted -> "submitted"
    | Cancelled -> "cancelled"

let countWordsAsync (path: string) (cancellationToken: CancellationToken) : Task<int> =
    task {
        let! content = File.ReadAllTextAsync(path, cancellationToken)
        return content.Split([| ' '; '\r'; '\n'; '\t' |], StringSplitOptions.RemoveEmptyEntries).Length
    }

[<EntryPoint>]
let main arguments =
    let quantityText = if arguments.Length > 0 then arguments[0] else "2"

    match parseQuantity quantityText with
    | Error message ->
        eprintfn "%s" message
        2
    | Ok quantity ->
        let order = {
            State = Submitted
            Items = [
                { Sku = "cable"; Quantity = quantity }
                { Sku = "label"; Quantity = Quantity.create 1 |> Result.defaultWith invalidOp }
            ]
        }

        let itemsToPack =
            order.Items
            |> Seq.filter (fun item -> Quantity.value item.Quantity >= 2)
            |> Seq.map (fun item -> item.Sku)
            |> Seq.toArray

        let totalUnits = order.Items |> List.sumBy (fun item -> Quantity.value item.Quantity)
        let inputPath = Path.Combine(__SOURCE_DIRECTORY__, "sample.txt")

        use cancellation = new CancellationTokenSource()

        try
            let words =
                countWordsAsync inputPath cancellation.Token
                |> Async.AwaitTask
                |> Async.RunSynchronously

            printfn "state = %s" (describeState order.State)
            printfn "total units = %d" totalUnits
            printfn "items with at least 2 units = %s" (String.Join(", ", itemsToPack))
            printfn "words = %d" words
            0
        with
        | :? FileNotFoundException as error ->
            eprintfn "Input file was not found: %s" error.FileName
            3
        | :? OperationCanceledException ->
            eprintfn "The operation was canceled."
            4
