module app.controllers {

    export interface IHomeScope extends ng.IScope {
        mensaje: string;
        cambiarMensaje(): void;
    }

    export class HomeController {

        static $inject = ['$scope'];

        constructor(private $scope: IHomeScope) {
            $scope.mensaje = "Hola desde TypeScript";

            $scope.cambiarMensaje = () => {
                $scope.mensaje = "Mensaje actualizado desde TypeScript";
            };
        }
    }

    angular
        .module('app')
        .controller('HomeController', HomeController);
}
