import Swal from "sweetalert2";


export default function useAlert() {
    
    function ConfirmAlert() {
        Swal.fire({
            title: "Compra finalizada!",
            text: "Já Ja seu produto será entregue em sua casa!",
            icon: "success"
        });
    }
        return { ConfirmAlert };

    }