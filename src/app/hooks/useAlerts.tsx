import Swal from "sweetalert2";

export default function useAlert() {
    
    function ConfirmAlert() {
        Swal.fire({
            title: "Parabéns!",
            text: "Você finalizou sua compra!",
            icon: "success"
        });
    }

        function doubleAlert() {
                Swal.fire({
            title: "Ótima escolha!",
            text: "você finalizou sua compra!",
            icon: "success"
        }).then((result) => {
            Swal.fire({
                position: "top-end",
                toast: true,
                icon: 'success',
                title: "Produto encaminhado para entrega",
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
            });
        });

        }
        return { ConfirmAlert, doubleAlert};

    }