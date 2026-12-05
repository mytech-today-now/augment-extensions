use v5.20;
use strict;
use warnings;
use open qw(:std :encoding(UTF-8));

use feature 'say';

if (@ARGV != 1) {
    die "Usage: perl safe-line-count.pl <input-file>\n";
}

my ($input_path) = @ARGV;
open my $input, '<:encoding(UTF-8)', $input_path
    or die "Cannot open '$input_path': $!\n";

my $line_count = 0;
$line_count++ while <$input>;
close $input or die "Cannot close '$input_path': $!\n";

say $line_count;
