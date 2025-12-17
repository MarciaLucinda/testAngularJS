app.controller("mainController", function($scope) {
    $scope.titulo = "Hola desde AngularJS";
    $scope.mensaje = "Este es tu primer proyecto AngularJS.";
    $scope.subtitulo = "sub";
     $scope.usuario = {};

      $scope.enviar = function() {
        if ($scope.formUsuario.$valid) {
            alert("Formulario enviado:\n" + JSON.stringify($scope.usuario, null, 2));
        }
    };
});