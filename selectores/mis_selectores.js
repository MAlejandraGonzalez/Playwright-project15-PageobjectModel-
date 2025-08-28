class miselementos{
elementos = {
        txt_usuario : '[data-test="username"]',
        txt_clave:'[data-test="password"]',
        btn_ingresar:'[data-test="login-button"]',
        btn_menu:{
                btn_role : "button",
                btn_nombre: "Open Menu"
        },
        btn_out:'[data-test="logout-sidebar-link"]',
        mensaje:'#root > div > div.login_wrapper > div.login_credentials_wrap > div > div.login_password > h4'

}
}

module.exports = new miselementos();