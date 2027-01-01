use std::string::FromUtf8Error;

const BINARY_SNIFF_BYTES: usize = 8000;

/// Returns `None` for binary data. Other invalid UTF-8 is replaced, so that a
/// Latin-1 comment cannot hide the directives next to it.
pub(crate) fn decode_source(bytes: Vec<u8>) -> Option<String> {
    match String::from_utf8(bytes) {
        Ok(text) => Some(text),
        Err(error) => {
            let is_binary = error
                .as_bytes()
                .iter()
                .take(BINARY_SNIFF_BYTES)
                .any(|&byte| byte == 0);
            (!is_binary).then(|| replace_invalid(error))
        }
    }
}

pub(crate) fn decode_diff(bytes: Vec<u8>) -> String {
    String::from_utf8(bytes).unwrap_or_else(replace_invalid)
}

fn replace_invalid(error: FromUtf8Error) -> String {
    String::from_utf8_lossy(error.as_bytes()).into_owned()
}

#[cfg(test)]
mod tests {
    use super::*;
    use rstest::rstest;

    #[rstest]
    #[case::utf8("é".as_bytes(), Some("é"))]
    #[case::utf8_with_nul(b"a\0b", Some("a\0b"))]
    #[case::latin1(b"caf\xe9\n# x", Some("caf\u{FFFD}\n# x"))]
    #[case::binary(b"\x89PNG\0", None)]
    fn decodes_source(#[case] bytes: &[u8], #[case] want: Option<&str>) {
        assert_eq!(decode_source(bytes.to_vec()).as_deref(), want);
    }

    #[test]
    fn diff_keeps_lines_around_binary_data() {
        assert_eq!(decode_diff(b"+\xff\0\n+x".to_vec()), "+\u{FFFD}\0\n+x");
    }
}
