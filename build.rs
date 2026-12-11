fn main() {
    const APP_ID: &str = "com.qnote.app";
    println!("cargo:rustc-env=Q_NOTE_APP_ID={APP_ID}");

    if std::env::var("CARGO_CFG_TARGET_OS").as_deref() == Ok("macos") {
        let out_dir = std::env::var_os("OUT_DIR").expect("Cargo output directory");
        let plist = std::path::Path::new(&out_dir).join("Info.plist");
        std::fs::write(
            &plist,
            format!(
                r#"<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleIdentifier</key><string>{APP_ID}</string>
</dict></plist>
"#
            ),
        )
        .expect("write embedded application metadata");
        println!(
            "cargo:rustc-link-arg-bin=q-note=-Wl,-sectcreate,__TEXT,__info_plist,{}",
            plist.display()
        );
    }

    slint_build::compile("ui/app.slint").expect("failed to compile Slint UI");

    println!("cargo:rerun-if-changed=app.rc");
    println!("cargo:rerun-if-changed=assets/app-icon.ico");

    #[cfg(target_os = "windows")]
    {
        embed_resource::compile("app.rc", embed_resource::NONE)
            .manifest_required()
            .expect("failed to embed the Windows application icon");
    }
}
