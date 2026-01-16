(function (window) {
    window.__env = window.__env || {};
    // backend API urls
    window.__env.SERVER_API_URL = '/api';
    //window.__env.CONTEXT= "/orion";
    window.__env.CONTEXT= "/";
    window.__env.authCodeFlowConfig = {
        // "issuer": 'https://adani.develop.hectronic.cloud/auth/realms/adani-fms',
        "issuer": 'http://localhost:8080/realms/adani-fms', // for local keycloak server
        "clientId": 'adani-fms',
        "responseType": 'code',
        "showDebugInformation": true,
        "requireHttps": false,
        "sessionChecksEnabled": false
    };
}(this));
