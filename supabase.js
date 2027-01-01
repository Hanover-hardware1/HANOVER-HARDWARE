const HANOVER_SUPABASE_URL = "https://kkqzldapxpdxgjsglxgf.supabase.co";
const HANOVER_SUPABASE_KEY = "sb_publishable_98MiFaEVQjxXPl_7jilDjg_oBtIiCfI";

if (!window.supabase) {
    console.error("Supabase library did not load.");
} else {
    window.hanoverDB = window.supabase.createClient(
        HANOVER_SUPABASE_URL,
        HANOVER_SUPABASE_KEY
    );

    console.log("Hanover database connected successfully.");
}